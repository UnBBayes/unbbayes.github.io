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
const inventoryTitles = new Set((raw as Raw[]).map((r) => norm(r.title)));
const fromScholar = (scholar as Verified[])
  .filter((r) => (r.relation === "core" || r.relation === "uses") && r.confidence !== "low" && !inventoryTitles.has(norm(r.title)))
  .map((r) => fromRaw({ ...r, citations: null, country_or_institution: null, found_via: ["Google Scholar"] } as unknown as Raw));

export const publications: Publication[] = [...(raw as Raw[]).filter((r) => !excluded.has(r.title)).map(fromRaw), ...additions, ...fromScholar]
  .map((p) => ({ ...p, talk: talkByPaper.get(norm(p.title)) }))
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title));
