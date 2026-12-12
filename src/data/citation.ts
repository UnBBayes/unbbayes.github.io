/**
 * How to cite UnBBayes (issue UnBBayes/unbbayes#1310). The same citations are in CITATION.cff,
 * the README and the docs (project/cite.md) of the main repository: keep them in step.
 *
 * Rule (Rommel, 2026-12-12): cite the 2011 chapter for UnBBayes itself, and the 2010 chapter
 * for MEBN and PR-OWL work. Ke Cai edited the 2011 book; he is not an author (#1399).
 */

/** The preferred citation: the 2011 chapter, in APA style. */
export const apa2011 =
  "Matsumoto, S., Carvalho, R. N., Ladeira, M., Costa, P. C. G., Santos, L. L., Silva, D., Onishi, M., & Machado, E. (2011). UnBBayes: A Java framework for probabilistic models in AI. In K. Cai (Ed.), Java in academia and research. iConcept Press.";

/** The preferred citation as BibTeX. */
export const bibtex2011 = `@incollection{matsumoto2011unbbayes,
  author    = {Matsumoto, Shou and Carvalho, Rommel N. and Ladeira, Marcelo and Costa, Paulo C. G. and
               Santos, Laecio L. and Silva, Danilo and Onishi, Michael and Machado, Emerson},
  title     = {{UnBBayes}: a {Java} Framework for Probabilistic Models in {AI}},
  booktitle = {Java in Academia and Research},
  editor    = {Cai, Ke},
  publisher = {iConcept Press},
  year      = {2011}
}`;

/** For MEBN and PR-OWL work: the 2010 chapter, in APA style (DOI checked in Crossref). */
export const apa2010 =
  "Carvalho, R. N., Laskey, K. B., Costa, P. C. G., Ladeira, M., Santos, L. L., & Matsumoto, S. (2010). UnBBayes: Modeling uncertainty for plausible reasoning in the Semantic Web. In G. Wu (Ed.), Semantic Web (pp. 1–28). InTech. https://doi.org/10.5772/7315";

/** The 2010 chapter as BibTeX. */
export const bibtex2010 = `@incollection{carvalho2010unbbayes,
  author    = {Carvalho, Rommel N. and Laskey, Kathryn B. and Costa, Paulo C. G. and Ladeira, Marcelo and
               Santos, Laecio L. and Matsumoto, Shou},
  title     = {{UnBBayes}: Modeling Uncertainty for Plausible Reasoning in the {Semantic Web}},
  booktitle = {Semantic Web},
  editor    = {Wu, Gang},
  publisher = {InTech},
  year      = {2010},
  pages     = {1--28},
  doi       = {10.5772/7315},
  isbn      = {978-953-7619-54-1}
}`;

/** The one generic line about plug-ins; their papers aren't listed. */
export const pluginsLine = "Some plug-ins have their own papers; see the plug-in's page.";
