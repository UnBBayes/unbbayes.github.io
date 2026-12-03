/**
 * Publications about or using UnBBayes, for the research page.
 *
 * Source: data-raw/unbbayes-papers.json (79 records compiled 2026-12-02 from the old site,
 * Crossref, OpenAIRE, Europe PMC, the UnB repository and web search; see data-raw/).
 * This file applies reviewed corrections on top, so the raw inventory stays as compiled.
 */
import raw from "../../data-raw/unbbayes-papers.json";
// Candidates from the Google Scholar profiles of Carvalho, Laskey, Matsumoto and Costa,
// checked for "UnBBayes" in the full text (2026-12-02); see data-raw/scholar-verified.json.
import scholar from "../../data-raw/scholar-verified.json";
// Papers from 2020–2026 by other groups, found by full-text search (OpenAlex, publisher PDFs)
// on 2026-12-02 and checked for "UnBBayes" in the text; see data-raw/post2019-candidates.json.
import post2019 from "../../data-raw/post2019-candidates.json";
import { talks } from "./talks";

export type Topic =
  | "mebn-prowl" | "learning-datamining" | "bayesian-networks" | "applications"
  | "prediction-markets" | "decision" | "other";

export interface Publication {
  title: string;
  authors: string[];
  year: number | null;
  venue: string | null;
  type: string;
  href: string | null;
  citations: number | null;
  relation: "core" | "uses"; // core: about UnBBayes itself; uses: a study that used it
  topic: Topic;
  domain: string | null;
  confidence: "high" | "medium" | "low";
  talk?: string; // YouTube id from talks.ts
}

export const topicLabel: Record<Topic, string> = {
  "mebn-prowl": "MEBN & PR-OWL",
  "learning-datamining": "Learning & data mining",
  "bayesian-networks": "Bayesian networks",
  applications: "Applications",
  "prediction-markets": "Prediction markets",
  decision: "Decision models",
  other: "Other",
};

type Raw = (typeof raw)[number];

// Records left out until someone can check them (sources blocked automated access).
const excluded = new Set([
  "Probabilistic Ontologies Incremental Modeling Using UnBBayes", // academia.edu: no year, venue or authors
]);

// Corrections confirmed against Crossref (2026-12-02).
const fixes: Record<string, Partial<Publication>> = {
  "Chantas et al. 2018 - MEBN/EM training for intangible cultural heritage (ACM Journal on Computing and Cultural Heritage; code built on UnBBayes libraries)": {
    title: "A Probabilistic, Ontological Framework for Safeguarding the Intangible Cultural Heritage",
    authors: ["Giannis Chantas", "Sotiris Karavarsamis", "Spiros Nikolopoulos", "Ioannis Kompatsiaris"],
    venue: "ACM Journal on Computing and Cultural Heritage",
    href: "https://doi.org/10.1145/3131610",
  },
};

// Replaces the inventory's placeholder for IEEE Xplore 7528144 (resolved via OpenAlex).
const hml = "Human-aided Multi-Entity Bayesian Networks Learning (cited by the HML-UnBBayes plugin site)";
fixes[hml] = {
  title: "A Process for Human-Aided Multi-Entity Bayesian Networks Learning in Predictive Situation Awareness",
  authors: ["Cheol Young Park", "Kathryn B. Laskey", "Paulo C. G. Costa", "Shou Matsumoto"],
  venue: "19th International Conference on Information Fusion (FUSION 2016), pp. 2116–2124",
  href: "https://ieeexplore.ieee.org/document/7528144",
};

// Found after the inventory was compiled (from Rommel's YouTube talks), checked on CEUR-WS.
const additions: Publication[] = [
  {
    title: "Using Bayesian Networks to Identify and Prevent Split Purchases in Brazil",
    authors: ["Rommel Carvalho", "Leonardo Sales", "Henrique Rocha", "Gilson Libório Mendes"],
    year: 2014,
    venue: "Bayesian Modeling Applications Workshop (BMAW 2014), CEUR-WS Vol-1218",
    type: "conference",
    href: "https://ceur-ws.org/Vol-1218/bmaw2014_paper_7.pdf",
    citations: null,
    relation: "core",
    topic: "applications",
    domain: "fraud detection (public procurement)",
    confidence: "high",
  },
];

const toHref = (v: string | null) => (!v ? null : v.startsWith("10.") ? `https://doi.org/${v}` : v);
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const talkByPaper = new Map(talks.filter((t) => t.paper).map((t) => [norm(t.paper!), t.id]));

function fromRaw(r: Raw): Publication {
  const p: Publication = {
    title: r.title,
    authors: (r.authors as string[]).filter((a) => a !== "et al."),
    year: r.year,
    venue: r.venue,
    type: r.type,
    href: toHref(r.url_or_doi),
    citations: r.citations?.count ?? null,
    relation: r.relation as Publication["relation"],
    topic: r.topic as Topic,
    domain: r.application_domain,
    confidence: r.confidence as Publication["confidence"],
  };
  return { ...p, ...fixes[r.title] };
}

// Scholar candidates whose full text confirms the UnBBayes connection. Low-confidence ones
// (e.g. an acknowledgment only) and unconfirmed ones stay out; see docs/research-to-review.md.
type Verified = (typeof scholar)[number];
// Rommel N. Carvalho (co-author) confirmed on 2026-12-02 that these used UnBBayes;
// their full text was paywalled or blocked, so the automatic check couldn't.
const confirmedByCoauthor = new Set([
  "Managing the Learner Model With Multi-Entity Bayesian Networks in Adaptive Hypermedia Systems",
  "A learner model based on multi-entity Bayesian networks and artificial intelligence in adaptive hypermedia educational systems",
  "Bayesian Networks for Managing Learner Models in Adaptive Hypermedia Systems: Emerging Research and Opportunities",
  "The initialization of the learner model combining the Bayesian networks and the stereotypes methods",
  "There's No More Need to be a Night OWL: on the PR-OWL for a MEBN Tool Before Nightfall",
  "A new research tool for hybrid Bayesian networks using script language",
  // CGU (Brazil's Office of the Comptroller General) work: the full text doesn't name the
  // tool, but Rommel confirmed UnBBayes was used.
  "Bayesian Models to Assess Risk of Corruption of Federal Management Units",
  "Measuring the Risk of Public Contracts Using Bayesian Classifiers",
  "Bayesian Networks on Income Tax Audit Selection - A Case Study of Brazilian Tax Administration",
].map(norm));
const confirmedVenue: Record<string, string> = {
  [norm("There's No More Need to be a Night OWL: on the PR-OWL for a MEBN Tool Before Nightfall")]:
    "Introduction to the Semantic Web: Concepts, Technologies and Applications (book chapter)",
};
const inventoryTitles = new Set((raw as Raw[]).map((r) => norm(r.title)));
const fromFullText = (post2019 as Verified[])
  .filter((r) => (r.relation === "core" || r.relation === "uses") && r.confidence !== "low" && !inventoryTitles.has(norm(r.title)))
  .map((r) => fromRaw({ ...r, citations: null, country_or_institution: null, found_via: ["Full-text search"] } as unknown as Raw));
const fromScholar = (scholar as Verified[])
  .map((r) => (confirmedByCoauthor.has(norm(r.title))
    ? { ...r, relation: "uses", confidence: "high", venue: r.venue ?? confirmedVenue[norm(r.title)] ?? null }
    : r))
  .filter((r) => (r.relation === "core" || r.relation === "uses") && r.confidence !== "low" && !inventoryTitles.has(norm(r.title)))
  .map((r) => fromRaw({ ...r, citations: null, country_or_institution: null, found_via: ["Google Scholar"] } as unknown as Raw));

export const publications: Publication[] = [...(raw as Raw[]).filter((r) => !excluded.has(r.title)).map(fromRaw), ...additions, ...fromScholar, ...fromFullText]
  .map((p) => ({ ...p, talk: talkByPaper.get(norm(p.title)) }))
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title));
