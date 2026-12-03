/**
 * What UnBBayes can do, grouped by area. Compiled from the source tree
 * (~/Developer/unbbayes), not from the old site; see docs/concept.md section 2.
 * `module` names the Java package or plug-in so a reader can find the code.
 */
export interface Capability {
  name: string;
  what: string;
  when: string; // "use it when…"
  module?: string;
  /** Where to read more: papers, project pages. Every link was checked on 2026-12-02. */
  links?: { label: string; href: string }[];
  /** YouTube id of a recorded talk (see src/data/talks.ts). */
  talk?: string;
}

export interface Area {
  id: string; // anchor used by the home page cards
  title: string;
  blurb: string;
  items: Capability[];
}

export const areas: Area[] = [
  {
    id: "bn",
    title: "Bayesian networks & decisions",
    blurb: "The classic core: build a network, enter evidence, get exact posteriors.",
    items: [
      { name: "Bayesian networks", what: "Graphical editor and exact inference with the junction-tree algorithm.", when: "you have a few dozen discrete variables and known dependencies.", module: "unbbayes.core" },
      { name: "Influence diagrams", what: "Decision and utility nodes on top of a BN; computes the best policy.", when: "you need to choose an action, not just a probability.", module: "unbbayes.core" },
      { name: "Object-oriented BNs", what: "Reusable network classes composed into larger models.", when: "the same sub-model repeats (components, sensors, patients).", module: "prs.oobn" },
      { name: "Multiply sectioned BNs", what: "A large model split into subnets that reason cooperatively.", when: "knowledge is distributed across agents or teams.", module: "prs.msbn" },
      { name: "Hybrid networks", what: "Continuous variables as Gaussian mixtures alongside discrete ones.", when: "some quantities are measurements, not categories.", module: "prs.hybridbn" },
      { name: "Noisy-MAX & explanations", what: "Compact causal tables, incremental junction tree, and most/least probable explanation.", when: "tables are too large to elicit, or you need the likeliest scenario." },
    ],
  },
  {
    id: "first-order",
    title: "First-order & relational reasoning",
    blurb: "When the number of entities isn't fixed in advance: suspects, ships, contracts.",
    items: [
      { name: "MEBN", what: "Multi-Entity Bayesian Networks: model fragments instantiated on demand for the entities in a situation.", when: "you reason about an unknown number of related objects.", module: "prs.mebn" },
      { name: "PR-OWL / PR-OWL 2", what: "Probabilistic ontologies: uncertainty in OWL, with a Protégé-based editor and reasoner.", when: "your domain is already an ontology and you need it to say how likely things are.", module: "prs.mebn" },
      { name: "Multi-Entity Decision Graphs", what: "Decisions and utilities in first-order models.", when: "MEBN situations also call for an action.", module: "prs.medg" },
      { name: "Markov logic networks", what: "Weighted first-order formulas with a graphical front end.", when: "your knowledge is rules that usually, not always, hold.", module: "prs.mln" },
      { name: "Probabilistic relational models", what: "Class-level dependencies over a relational schema, including reference uncertainty.", when: "the data lives in tables with foreign keys.", module: "prs.prm" },
    ],
  },
  {
    id: "learning",
    title: "Learning & data mining",
    blurb: "Get a network from data instead of drawing it by hand.",
    items: [
      { name: "Structure learning", what: "K2, B, CBL-A and CBL-B search algorithms.", when: "you have data but no agreed causal graph." },
      { name: "Parameter & incremental learning", what: "Estimate tables from data and keep them updated as new cases arrive.", when: "the structure is known and data keeps flowing." },
      { name: "UnBMiner", what: "Data-mining toolkit: Naive Bayes and ID3 decision-tree classifiers, with evaluation.", when: "you want a classifier with probabilities you can inspect." },
      { name: "Human-aided MEBN learning", what: "Learn first-order models with an expert in the loop.", when: "data is scarce and expert knowledge is not.", module: "hmlp" },
    ],
  },
  {
    id: "approximate",
    title: "Approximate & second-order inference",
    blurb: "For models too large for exact inference, or when the probabilities themselves are uncertain.",
    items: [
      { name: "Sampling", what: "Logic sampling, likelihood weighting and Gibbs sampling, for BNs and grounded MEBN.", when: "the network's treewidth makes exact inference too slow." },
      { name: "Subjective Bayesian networks", what: "Subjective-logic opinions: belief, disbelief and uncertainty about each probability.", when: "you must say how sure you are about the numbers.", module: "prs.sbn" },
    ],
  },
  {
    id: "integration",
    title: "Integration",
    blurb: "Use UnBBayes from your own software.",
    items: [
      { name: "Java API", what: "Every model and algorithm is a library call; the GUI is optional.", when: "you embed reasoning in a JVM application." },
      { name: "Plug-ins", what: "Plug-in architecture (JPF) for new node types, algorithms and file formats.", when: "you extend UnBBayes without forking it." },
      { name: "File formats", what: "Hugin .net, Netica .dne, XMLBIF, PR-OWL .owl, UBF, libDAI factor graphs, CSV evidence.", when: "models come from, or go to, other tools." },
      { name: "REST server (in progress)", what: "Spring Boot service exposing networks over HTTP; several endpoints are still stubs.", when: "you want inference as a service — contributions welcome.", module: "server" },
    ],
  },
  {
    id: "applications",
    title: "Built on UnBBayes",
    blurb: "Research systems and studies that used UnBBayes as their reasoning engine. Each links to the paper, and to the recorded talk when there is one.",
    items: [
      {
        name: "Procurement fraud detection (Brazil)",
        what: "A probabilistic ontology that fuses evidence about companies, people and public contracts to flag likely fraud, built with Brazil's Office of the Comptroller General (CGU).",
        when: "evidence is spread across many related entities.",
        links: [
          { label: "Paper (URSW 2009)", href: "http://c4i.gmu.edu/ursw/2009/papers/URSW2009_F2_CarvalhoEtAl.pdf" },
          { label: "Revised version (LNCS 7123)", href: "https://doi.org/10.1007/978-3-642-35975-0_2" },
        ],
        talk: "2D5A2xX9yOU",
      },
      {
        name: "Split-purchase detection (Brazil)",
        what: "Bayesian networks to identify and prevent purchases split to avoid public bidding rules.",
        when: "you look for a pattern across many small transactions.",
        talk: "UVOsztdSQ3A",
      },
      {
        name: "PROGNOS: naval situational awareness",
        what: "Predictive situation assessment for naval operations, fusing reports with PR-OWL probabilistic ontologies.",
        when: "you fuse uncertain reports about many entities over time.",
        links: [{ label: "Paper (FUSION 2010)", href: "https://doi.org/10.1109/ICIF.2010.5711970" }],
        talk: "aCOBDz2nMx0",
      },
      {
        name: "Maritime domain awareness",
        what: "A probabilistic ontology for identifying ships of interest at sea, from the PR-OWL 2 research.",
        when: "you need a documented, reusable model for a whole domain.",
        links: [{ label: "Paper (FUSION 2011)", href: "http://seor.vse.gmu.edu/~klaskey/papers/CarvalhoEtAlFusion2011.pdf" }],
        talk: "wcZL0MKR0G4",
      },
      {
        name: "Combinatorial prediction markets (DAGGRE / SciCast)",
        what: "Probability and asset updating with Bayesian networks, so forecasters can trade on combinations of related questions.",
        when: "many people forecast related questions at once.",
        links: [{ label: "Paper (UAI 2012, arXiv)", href: "https://arxiv.org/abs/1210.4900" }],
      },
      {
        name: "Underwater robots (SWARMs project)",
        what: "Context reasoning with MEBN for cooperating autonomous underwater vehicles, by a European research team.",
        when: "robots must reason about an uncertain, changing environment.",
        links: [
          { label: "Paper (arXiv)", href: "https://arxiv.org/abs/1706.07204" },
          { label: "SWARMs ontology (Sensors 2017)", href: "https://doi.org/10.3390/s17030569" },
        ],
      },
    ],
  },
];
