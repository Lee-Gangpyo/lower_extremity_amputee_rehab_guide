"use client";

import { startTransition, useDeferredValue, useState } from "react";
import { calculateAssessmentScore } from "@/lib/assessment-engine";
import type {
  AssessmentResponseMap,
  AssessmentTemplate,
  AssessmentResponseValue,
} from "@/lib/types";

interface AssessmentSessionFormProps {
  templates: AssessmentTemplate[];
  initialTemplateId: string;
  initialResponses: AssessmentResponseMap;
}

export function AssessmentSessionForm({
  templates,
  initialTemplateId,
  initialResponses,
}: AssessmentSessionFormProps) {
  const [templateId, setTemplateId] = useState(initialTemplateId);
  const template =
    templates.find((candidate) => candidate.id === templateId) ?? templates[0];
  const [responses, setResponses] = useState<AssessmentResponseMap>(
    initialResponses,
  );

  const deferredResponses = useDeferredValue(responses);
  const score = calculateAssessmentScore(template, deferredResponses);

  function updateResponse(itemId: string, value: AssessmentResponseValue) {
    setResponses((current) => ({
      ...current,
      [itemId]: value,
    }));
  }

  function handleTemplateChange(nextTemplateId: string) {
    startTransition(() => {
      setTemplateId(nextTemplateId);
      setResponses({});
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="glass-panel rounded-[2rem] p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label">Assessment Session</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
              실시간 평가 입력
            </h2>
          </div>
          <label className="text-sm font-medium text-muted">
            평가 템플릿
            <select
              value={template.id}
              onChange={(event) => handleTemplateChange(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none"
            >
              {templates.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
          {template.description}
        </p>

        <div className="mt-6 grid gap-4">
          {template.items.map((item) => {
            const currentValue = responses[item.id];
            return (
              <label
                key={item.id}
                className="rounded-[1.5rem] border border-line bg-white/80 p-4"
              >
                <p className="font-semibold text-ink">{item.label}</p>
                {item.helperText ? (
                  <p className="mt-1 text-sm text-muted">{item.helperText}</p>
                ) : null}
                {item.type === "text" ? (
                  <textarea
                    value={typeof currentValue === "string" ? currentValue : ""}
                    onChange={(event) => updateResponse(item.id, event.target.value)}
                    className="mt-3 min-h-28 w-full rounded-2xl border border-line bg-canvas px-4 py-3 outline-none"
                  />
                ) : null}
                {item.type === "number" ? (
                  <input
                    type="number"
                    min={item.min}
                    max={item.max}
                    step={item.step ?? 1}
                    value={typeof currentValue === "number" ? currentValue : ""}
                    onChange={(event) =>
                      updateResponse(item.id, Number(event.target.value))
                    }
                    className="mt-3 w-full rounded-2xl border border-line bg-canvas px-4 py-3 outline-none"
                  />
                ) : null}
                {item.type === "boolean" ? (
                  <div className="mt-3 flex gap-3">
                    {[true, false].map((option) => (
                      <button
                        key={option ? "true" : "false"}
                        type="button"
                        onClick={() => updateResponse(item.id, option)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${
                          currentValue === option
                            ? "bg-brand text-white"
                            : "border border-line bg-white text-muted"
                        }`}
                      >
                        {option ? "예" : "아니오"}
                      </button>
                    ))}
                  </div>
                ) : null}
                {item.type === "select" ? (
                  <select
                    value={typeof currentValue === "string" ? currentValue : ""}
                    onChange={(event) => updateResponse(item.id, event.target.value)}
                    className="mt-3 w-full rounded-2xl border border-line bg-canvas px-4 py-3 outline-none"
                  >
                    <option value="">선택하세요</option>
                    {item.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : null}
              </label>
            );
          })}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="glass-panel rounded-[2rem] p-6">
          <p className="section-label">Score</p>
          <h3 className="mt-4 font-display text-3xl font-semibold text-ink">
            {score.value ?? "기록형"}
          </h3>
          <p className="mt-3 text-sm text-muted">{template.scoring.label}</p>
          {score.interpretation ? (
            <p className="mt-4 text-sm leading-7 text-ink">{score.interpretation}</p>
          ) : null}
        </div>
        <div className="glass-panel rounded-[2rem] p-6">
          <p className="section-label">Persistence</p>
          <p className="mt-4 text-sm leading-7 text-muted">
            이 초기 골격에서는 평가 입력을 실시간 계산해 확인할 수 있고, Supabase
            테이블과 RLS 정책을 구성한 뒤 서버 저장으로 연결할 수 있습니다.
          </p>
          <button
            type="button"
            onClick={() => window.print()}
            className="mt-4 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
          >
            인쇄용 보기
          </button>
        </div>
      </aside>
    </div>
  );
}
