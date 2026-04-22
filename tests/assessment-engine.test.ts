import { describe, expect, it } from "vitest";
import { calculateAssessmentScore } from "@/lib/assessment-engine";
import { assessmentTemplates } from "@/lib/content";

describe("calculateAssessmentScore", () => {
  it("calculates average scores for NRS", () => {
    const template = assessmentTemplates.find((candidate) => candidate.id === "nrs");
    expect(template).toBeDefined();

    const result = calculateAssessmentScore(template!, {
      "residual-limb-pain": 6,
      "phantom-pain": 3,
      "exercise-pain": 9,
    });

    expect(result.value).toBe(6);
    expect(result.interpretation).toContain("중등도");
  });

  it("returns null for non-scored templates", () => {
    const template = assessmentTemplates.find(
      (candidate) => candidate.id === "general-profile",
    );
    expect(template).toBeDefined();

    const result = calculateAssessmentScore(template!, {
      "surgery-date": "2026-02-10",
    });

    expect(result.value).toBeNull();
    expect(result.interpretation).toBe("자동 계산 없음");
  });
});
