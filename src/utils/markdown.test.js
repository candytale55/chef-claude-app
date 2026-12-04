import { describe, expect, it } from "vitest";
import { normalizeMarkdownTables } from "./markdown";

describe("normalizeMarkdownTables", () => {
  it("separates rows from a table returned on one line", () => {
    const markdown =
      "Ingredients\n| Pantry | Extras | |---|---| | tomatoes | oil | | | basil |";

    expect(normalizeMarkdownTables(markdown)).toBe(
      "Ingredients\n| Pantry | Extras |\n| --- | --- |\n| tomatoes | oil |\n|  | basil |"
    );
  });

  it("leaves regular Markdown unchanged", () => {
    const markdown = "# Recipe\n\nUse the ingredients.";

    expect(normalizeMarkdownTables(markdown)).toBe(markdown);
  });
});
