import { describe, expect, it } from "vitest";
import capitalizeWord from "./capitalize";

describe("capitalizeWord", () => {
  it("formats a mixed-case ingredient name for display", () => {
    expect(capitalizeWord("oRegAnO")).toBe("Oregano");
  });

  it("preserves valid behavior for empty and single-character values", () => {
    expect(capitalizeWord("")).toBe("");
    expect(capitalizeWord("a")).toBe("A");
  });
});
