/**
 * Parser for the Hugin `.net` format that UnBBayes reads and writes.
 *
 * Grammar (the parts we need):
 *   net { key = value; ... }
 *   node <id> { label = "..."; position = (x y); states = ("a" "b"); }
 *   potential (<child> | <parent1> <parent2> ...) { data = (nested numbers); }
 * Values are strings, numbers, identifiers, or parenthesized lists of values.
 * `%` starts a comment that runs to the end of the line.
 */

export interface BNNode {
  id: string;
  label: string;
  states: string[];
  position: [number, number];
}

export interface CPT {
  child: string;
  parents: string[];
  /** Row-major: first parent varies slowest, child state varies fastest. */
  values: number[];
}

export interface BayesNet {
  name: string;
  nodes: BNNode[];
  cpts: CPT[];
}

type Value = string | number | Value[];
type Token = { kind: "str" | "num" | "id" | "sym"; text: string };

function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === "%") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === '"') {
      let j = i + 1;
      while (j < src.length && src[j] !== '"') j++;
      tokens.push({ kind: "str", text: src.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    if ("{}()=;|".includes(c)) { tokens.push({ kind: "sym", text: c }); i++; continue; }
    let j = i;
    while (j < src.length && !/[\s{}()=;|"%]/.test(src[j])) j++;
    const text = src.slice(i, j);
    tokens.push({ kind: /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(text) ? "num" : "id", text });
    i = j;
  }
  return tokens;
}

export function parseNet(src: string): BayesNet {
  const t = tokenize(src);
  let p = 0;
  const peek = () => t[p];
  const next = () => t[p++];
  const expect = (text: string) => {
    const tok = next();
    if (!tok || tok.text !== text) throw new Error(`Expected '${text}' but found '${tok?.text ?? "end of file"}'`);
  };

  function value(): Value {
    const tok = next();
    if (tok.text === "(" && tok.kind === "sym") {
      const list: Value[] = [];
      while (peek().text !== ")") list.push(value());
      next();
      return list;
    }
    if (tok.kind === "num") return Number(tok.text);
    return tok.text;
  }

  function block(): Record<string, Value> {
    expect("{");
    const props: Record<string, Value> = {};
    while (peek().text !== "}") {
      const key = next().text;
      expect("=");
      props[key] = value();
      if (peek().text === ";") next();
    }
    next();
    return props;
  }

  const flatten = (v: Value): number[] =>
    Array.isArray(v) ? v.flatMap(flatten) : typeof v === "number" ? [v] : [];

  const net: BayesNet = { name: "", nodes: [], cpts: [] };
  while (p < t.length) {
    const kw = next().text;
    if (kw === "net") {
      const props = block();
      net.name = typeof props.name === "string" ? props.name : "";
    } else if (kw === "node") {
      const id = next().text;
      const props = block();
      const pos = (props.position as number[]) ?? [0, 0];
      net.nodes.push({
        id,
        label: typeof props.label === "string" && props.label ? props.label : id,
        states: (props.states as string[]) ?? [],
        position: [pos[0], pos[1]],
      });
    } else if (kw === "potential") {
      expect("(");
      const child = next().text;
      const parents: string[] = [];
      if (peek().text === "|") {
        next();
        while (peek().text !== ")") parents.push(next().text);
      }
      expect(")");
      const props = block();
      net.cpts.push({ child, parents, values: flatten(props.data ?? []) });
    } else if (kw === "decision" || kw === "utility") {
      throw new Error(`'${kw}' nodes (influence diagrams) are not supported by the web demo yet`);
    } else {
      throw new Error(`Unexpected token '${kw}'`);
    }
  }

  // Validate table sizes so a malformed model fails loudly instead of giving wrong numbers.
  const card = new Map(net.nodes.map((n) => [n.id, n.states.length]));
  for (const cpt of net.cpts) {
    const expected = [...cpt.parents, cpt.child].reduce((acc, v) => {
      const k = card.get(v);
      if (k === undefined) throw new Error(`Potential for '${cpt.child}' refers to unknown node '${v}'`);
      return acc * k;
    }, 1);
    if (cpt.values.length !== expected) {
      throw new Error(`Potential for '${cpt.child}' has ${cpt.values.length} numbers; expected ${expected}`);
    }
  }
  return net;
}
