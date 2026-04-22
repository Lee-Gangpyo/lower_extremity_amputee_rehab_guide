"use client";

import { useState } from "react";
import type { AssessmentTemplate } from "@/lib/types";

export function AssessmentAdmin({
  templates,
}: {
  templates: AssessmentTemplate[];
}) {
  const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0]?.id);
  const template = templates.find((candidate) => candidate.id === selectedTemplateId);

  if (!template) {
    return null;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
      <aside className="glass-panel rounded-[2rem] p-5">
        <p className="section-label">Assessment Templates</p>
        <div className="mt-5 space-y-2">
          {templates.map((candidate) => (
            <button
              key={candidate.id}
              type="button"
              onClick={() => setSelectedTemplateId(candidate.id)}
              className={`w-full rounded-2xl px-4 py-3 text-left text-sm ${
                selectedTemplateId === candidate.id
                  ? "bg-brand text-white"
                  : "border border-line bg-white/70 text-muted"
              }`}
            >
              {candidate.title}
            </button>
          ))}
        </div>
      </aside>
      <section className="glass-panel rounded-[2rem] p-6">
        <p className="section-label">Rule Editor</p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
          {template.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">{template.description}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-muted">
            계산 방식
            <input
              defaultValue={template.scoring.method}
              className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none"
            />
          </label>
          <label className="text-sm font-medium text-muted">
            표시 라벨
            <input
              defaultValue={template.scoring.label}
              className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none"
            />
          </label>
        </div>
        <div className="mt-6 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <p className="text-sm font-semibold text-ink">입력 항목</p>
          <ul className="mt-4 grid gap-3 text-sm text-muted">
            {template.items.map((item) => (
              <li key={item.id} className="rounded-2xl border border-line bg-canvas px-4 py-3">
                {item.label} · {item.type}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
