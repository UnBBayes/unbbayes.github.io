/**
 * Licence line (issue UnBBayes/unbbayes#1331).
 *
 * The footer, shown on every page, carries the agreed LGPL sentence and links it to the
 * project's LICENSE.txt. The same sentence is in the README and the docs home of the main
 * repo; this test guards the site's copy against accidental edits.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const footer = readFileSync(new URL("../src/components/Footer.astro", import.meta.url), "utf8");
// Collapse the template's line breaks and markup so the sentence reads as rendered text.
const text = footer.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ");

describe("footer licence line", () => {
  it("states the LGPL terms in the agreed words", () => {
    expect(text).toContain(
      "UnBBayes is free software under the GNU LGPL v3: you can use it as a library in proprietary applications. " +
        "If you distribute a modified UnBBayes, you must share those changes under the same licence.",
    );
  });

  it("links the licence name to the project's LICENSE.txt", () => {
    expect(footer).toContain('<a href="https://github.com/UnBBayes/unbbayes/blob/main/LICENSE.txt">GNU LGPL v3</a>');
  });
});
