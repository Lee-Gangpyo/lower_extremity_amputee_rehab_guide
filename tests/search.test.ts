import { describe, expect, it } from "vitest";
import { searchEntries } from "@/lib/search";

describe("searchEntries", () => {
  it("finds prosthetic knee models by product name", () => {
    const results = searchEntries("c-leg");
    expect(results.some((entry) => entry.href.includes("/prosthetic-knees"))).toBe(
      true,
    );
  });

  it("finds guide sections by Korean keywords", () => {
    const results = searchEntries("홈재활");
    expect(results.some((entry) => entry.href.includes("/guide/part-1"))).toBe(
      true,
    );
  });

  it("finds appendix references by BLART keyword", () => {
    const results = searchEntries("BLART");
    expect(results.some((entry) => entry.href.includes("/appendix#"))).toBe(true);
  });
});
