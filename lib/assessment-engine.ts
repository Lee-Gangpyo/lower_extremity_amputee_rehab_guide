import type {
  AssessmentResponseMap,
  AssessmentTemplate,
  AssessmentOption,
} from "@/lib/types";

function resolveOptionScore(
  template: AssessmentTemplate,
  itemId: string,
  value: string,
) {
  const item = template.items.find((candidate) => candidate.id === itemId);
  const option = item?.options?.find(
    (candidate: AssessmentOption) => candidate.value === value,
  );
  return option?.score ?? 0;
}

export function calculateAssessmentScore(
  template: AssessmentTemplate,
  responses: AssessmentResponseMap,
) {
  const numericValues = template.items.flatMap((item) => {
    const value = responses[item.id];
    if (item.type === "number" && typeof value === "number") {
      return [value];
    }
    if (item.type === "boolean" && typeof value === "boolean") {
      return [value ? 1 : 0];
    }
    if (item.type === "select" && typeof value === "string") {
      return [resolveOptionScore(template, item.id, value)];
    }
    return [];
  });

  if (template.scoring.method === "none") {
    return {
      value: null,
      interpretation: "자동 계산 없음",
    };
  }

  const total = numericValues.reduce((sum, current) => sum + current, 0);
  const value =
    template.scoring.method === "average" && numericValues.length > 0
      ? Number((total / numericValues.length).toFixed(1))
      : total;

  const band = template.scoring.interpretation?.find(
    (candidate) => value >= candidate.min && value <= candidate.max,
  );

  return {
    value,
    interpretation: band ? `${band.label}: ${band.description}` : undefined,
  };
}
