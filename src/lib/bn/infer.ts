/**
 * Exact inference by variable elimination.
 *
 * P(Q | evidence) is computed by multiplying the conditional probability tables (factors),
 * fixing the evidence, and summing out every other variable one at a time. The order of
 * elimination is chosen greedily so the intermediate tables stay small (min-size heuristic).
 * Same answers as UnBBayes's junction tree; simpler to read, and fast for networks of this size.
 */
import type { BayesNet } from "./parseNet";

export type Evidence = Record<string, number>; // node id -> state index

interface Factor {
  vars: string[];
  card: number[];
  values: Float64Array; // row-major: last variable varies fastest
}

function strides(card: number[]): number[] {
  const s = new Array(card.length).fill(1);
  for (let i = card.length - 2; i >= 0; i--) s[i] = s[i + 1] * card[i + 1];
  return s;
}

function product(a: Factor, b: Factor, cardOf: Map<string, number>): Factor {
  const vars = [...a.vars, ...b.vars.filter((v) => !a.vars.includes(v))];
  const card = vars.map((v) => cardOf.get(v)!);
  const size = card.reduce((x, y) => x * y, 1);
  const values = new Float64Array(size);
  const sa = strides(a.card), sb = strides(b.card);
  const posA = vars.map((v) => a.vars.indexOf(v));
  const posB = vars.map((v) => b.vars.indexOf(v));
  const idx = new Array(vars.length).fill(0);
  for (let i = 0; i < size; i++) {
    let ia = 0, ib = 0;
    for (let k = 0; k < vars.length; k++) {
      if (posA[k] >= 0) ia += idx[k] * sa[posA[k]];
      if (posB[k] >= 0) ib += idx[k] * sb[posB[k]];
    }
    values[i] = a.values[ia] * b.values[ib];
    for (let k = vars.length - 1; k >= 0; k--) { // odometer increment
      if (++idx[k] < card[k]) break;
      idx[k] = 0;
    }
  }
  return { vars, card, values };
}

/** Sum out one variable, or (with `fixed`) keep only the slice where it equals a state. */
function marginalize(f: Factor, v: string, fixed?: number): Factor {
  const k = f.vars.indexOf(v);
  const vars = f.vars.filter((_, i) => i !== k);
  const card = f.card.filter((_, i) => i !== k);
  const outer = f.card.slice(0, k).reduce((x, y) => x * y, 1);
  const inner = f.card.slice(k + 1).reduce((x, y) => x * y, 1);
  const values = new Float64Array(outer * inner);
  for (let o = 0; o < outer; o++)
    for (let s = 0; s < f.card[k]; s++) {
      if (fixed !== undefined && s !== fixed) continue;
      for (let i = 0; i < inner; i++) values[o * inner + i] += f.values[(o * f.card[k] + s) * inner + i];
    }
  return { vars, card, values };
}

export function posterior(net: BayesNet, query: string, evidence: Evidence = {}): number[] {
  const cardOf = new Map(net.nodes.map((n) => [n.id, n.states.length]));
  if (!cardOf.has(query)) throw new Error(`Unknown node '${query}'`);
  for (const [v, s] of Object.entries(evidence)) {
    const k = cardOf.get(v);
    if (k === undefined) throw new Error(`Unknown evidence node '${v}'`);
    if (!Number.isInteger(s) || s < 0 || s >= k) throw new Error(`Invalid state ${s} for '${v}'`);
  }
  if (query in evidence) return Array.from({ length: cardOf.get(query)! }, (_, i) => (i === evidence[query] ? 1 : 0));

  // Factors from CPTs, with evidence applied.
  let factors: Factor[] = net.cpts.map((c) => {
    let f: Factor = {
      vars: [...c.parents, c.child],
      card: [...c.parents, c.child].map((v) => cardOf.get(v)!),
      values: Float64Array.from(c.values),
    };
    for (const v of f.vars) if (v in evidence) f = marginalize(f, v, evidence[v]);
    return f;
  });

  // Eliminate every hidden variable, smallest resulting table first.
  const hidden = new Set(net.nodes.map((n) => n.id).filter((v) => v !== query && !(v in evidence)));
  while (hidden.size) {
    let best = "", bestSize = Infinity;
    for (const v of hidden) {
      const scope = new Set(factors.filter((f) => f.vars.includes(v)).flatMap((f) => f.vars));
      const size = [...scope].reduce((x, u) => x * cardOf.get(u)!, 1);
      if (size < bestSize) { best = v; bestSize = size; }
    }
    const touching = factors.filter((f) => f.vars.includes(best));
    factors = factors.filter((f) => !f.vars.includes(best));
    if (touching.length) factors.push(marginalize(touching.reduce((a, b) => product(a, b, cardOf)), best));
    hidden.delete(best);
  }

  const joint = factors.reduce((a, b) => product(a, b, cardOf));
  const result = joint.vars.length ? Array.from(joint.values) : [joint.values[0]];
  const z = result.reduce((x, y) => x + y, 0);
  if (z === 0) throw new Error("The evidence is impossible under this model (probability 0)");
  return result.map((x) => x / z);
}

/** Posterior for every node: what the UI shows after each click. */
export function allPosteriors(net: BayesNet, evidence: Evidence = {}): Record<string, number[]> {
  return Object.fromEntries(net.nodes.map((n) => [n.id, posterior(net, n.id, evidence)]));
}
