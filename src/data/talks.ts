/**
 * Recorded talks and tutorials about UnBBayes and the research built on it, from
 * Rommel N. Carvalho's YouTube channel (@RommelNovaesCarvalhoPhD), checked 2026-12-02.
 * `paper` is the matching title in data-raw/unbbayes-papers.json, when there is one; the
 * research explorer uses it to put a "Watch the talk" button on the paper.
 */
export interface Talk {
  id: string; // YouTube video id
  title: string;
  event: string;
  year: number; // event year from the title; for tutorials, the upload year
  minutes: number;
  kind: "tutorial" | "talk";
  paper?: string;
}

export const talks: Talk[] = [
  // Tutorials
  { id: "FZa1Obn9qI0", title: "UnBBayes overview", event: "Tutorial", year: 2009, minutes: 10, kind: "tutorial" },
  { id: "ExlfjBQfvMk", title: "Create and compile a Bayesian network", event: "Tutorial", year: 2009, minutes: 10, kind: "tutorial" },
  { id: "ypQblbrN3Yo", title: "Performance evaluation for multi-sensor classification", event: "Tutorial", year: 2009, minutes: 8, kind: "tutorial" },
  { id: "Asr0I-9JSrI", title: "Probabilistic ontology modeling using UnBBayes", event: "Video conference with IBA (Pakistan) PhD students; uploaded 2014", year: 2014, minutes: 97, kind: "tutorial" },

  // Research talks
  { id: "Zl5rmag6BqY", title: "Probabilistic Ontology: Representation and Modeling Methodology", event: "PhD defense, George Mason University", year: 2011, minutes: 57, kind: "talk", paper: "Probabilistic Ontology: Representation and Modeling Methodology" },
  { id: "2D5A2xX9yOU", title: "Probabilistic Ontology and Knowledge Fusion for Procurement Fraud Detection in Brazil", event: "URSW 2009", year: 2009, minutes: 32, kind: "talk", paper: "Probabilistic Ontology and Knowledge Fusion for Procurement Fraud Detection in Brazil" },
  { id: "cyGM93Ywxpc", title: "PR-OWL 2.0 — Bridging the Gap to OWL Semantics", event: "URSW 2010", year: 2010, minutes: 27, kind: "talk", paper: "PR-OWL 2.0 - Bridging the Gap to OWL Semantics" },
  { id: "aCOBDz2nMx0", title: "PROGNOS: Predictive Situational Awareness with Probabilistic Ontologies", event: "FUSION 2010", year: 2010, minutes: 21, kind: "talk", paper: "PROGNOS: Predictive Situational Awareness with Probabilistic Ontologies" },
  { id: "wcZL0MKR0G4", title: "Modeling a Probabilistic Ontology for Maritime Domain Awareness", event: "FUSION 2011", year: 2011, minutes: 24, kind: "talk", paper: "Modeling a Probabilistic Ontology for Maritime Domain Awareness" },
  { id: "r-ygmpf217U", title: "UMP-ST plug-in", event: "URSW 2013", year: 2013, minutes: 33, kind: "talk", paper: "UMP-ST plug-in: a tool for documenting, maintaining, and evolving probabilistic ontologies" },
  { id: "O6WKJIVktac", title: "A GUI for MLN", event: "URSW 2013", year: 2013, minutes: 16, kind: "talk", paper: "A GUI for MLN" },
  { id: "UVOsztdSQ3A", title: "Using Bayesian Networks to Identify and Prevent Split Purchases in Brazil", event: "BMAW 2014", year: 2014, minutes: 20, kind: "talk", paper: "Using Bayesian Networks to Identify and Prevent Split Purchases in Brazil" },
];
