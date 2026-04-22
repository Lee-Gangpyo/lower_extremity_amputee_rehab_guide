"use client";

import { useState } from "react";
import type { GuidePart, GuideSection, ReferenceCollection } from "@/lib/types";

interface ContentAdminProps {
  parts: GuidePart[];
  referenceCollection: ReferenceCollection;
}

type SelectedNode =
  | { kind: "guide"; partId: string; sectionId: string }
  | { kind: "reference"; sectionId: string };

export function ContentAdmin({
  parts,
  referenceCollection,
}: ContentAdminProps) {
  const [selectedNode, setSelectedNode] = useState<SelectedNode>({
    kind: "guide",
    partId: parts[0]?.id ?? "",
    sectionId: parts[0]?.groups[0]?.sections[0]?.id ?? "",
  });

  const selectedSection = (() => {
    if (selectedNode.kind === "reference") {
      return referenceCollection.items.find((section) => section.id === selectedNode.sectionId);
    }

    return parts
      .flatMap((part) => part.sections)
      .find((section) => section.id === selectedNode.sectionId);
  })();

  return (
    <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
      <aside className="rounded-[2rem] border border-line/80 bg-white/60 p-5">
        <p className="section-label">Content Tree</p>
        <div className="mt-5 space-y-6">
          {parts.map((part) => (
            <div key={part.id}>
              <p className="text-sm font-semibold text-brand">{part.title}</p>
              <div className="mt-3 space-y-4">
                {part.groups.map((group) => (
                  <div key={group.id} className="border-l border-line/70 pl-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      {group.title}
                    </p>
                    <div className="mt-2 space-y-2">
                      {group.sections.map((section) => (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() =>
                            setSelectedNode({
                              kind: "guide",
                              partId: part.id,
                              sectionId: section.id,
                            })
                          }
                          className={`w-full rounded-2xl px-4 py-3 text-left text-sm transition ${
                            selectedNode.kind === "guide" &&
                            selectedNode.sectionId === section.id
                              ? "bg-brand text-white"
                              : "border border-line bg-white/70 text-muted hover:border-brand hover:text-brand"
                          }`}
                        >
                          {section.navLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="text-sm font-semibold text-brand">{referenceCollection.title}</p>
            <div className="mt-3 space-y-2">
              {referenceCollection.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setSelectedNode({
                      kind: "reference",
                      sectionId: item.id,
                    })
                  }
                  className={`w-full rounded-2xl px-4 py-3 text-left text-sm transition ${
                    selectedNode.kind === "reference" &&
                    selectedNode.sectionId === item.id
                      ? "bg-brand text-white"
                      : "border border-line bg-white/70 text-muted hover:border-brand hover:text-brand"
                  }`}
                >
                  {item.navLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <section className="rounded-[2rem] border border-line/80 bg-white/60 p-6">
        {selectedSection ? (
          <ContentEditorPanel section={selectedSection} />
        ) : (
          <p className="text-sm text-muted">선택된 콘텐츠가 없습니다.</p>
        )}
      </section>
    </div>
  );
}

function ContentEditorPanel({ section }: { section: GuideSection }) {
  return (
    <>
      <p className="section-label">CMS Editor</p>
      <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
        {section.title}
      </h2>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <label className="text-sm font-medium text-muted">
          정식 제목
          <input
            defaultValue={section.title}
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink focus-visible:border-brand"
          />
        </label>
        <label className="text-sm font-medium text-muted">
          탐색 라벨
          <input
            defaultValue={section.navLabel}
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink focus-visible:border-brand"
          />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium text-muted">
        요약
        <textarea
          defaultValue={section.summary}
          className="mt-2 min-h-36 w-full rounded-[1.5rem] border border-line bg-white px-4 py-3 text-ink focus-visible:border-brand"
        />
      </label>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <label className="text-sm font-medium text-muted">
          표준 태그
          <input
            defaultValue={section.tags.join(", ")}
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink focus-visible:border-brand"
          />
        </label>
        <label className="text-sm font-medium text-muted">
          관련 참고 섹션 ID
          <input
            defaultValue={(section.relatedSectionIds ?? []).join(", ")}
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink focus-visible:border-brand"
          />
        </label>
      </div>
      <div className="mt-6 rounded-[1.5rem] border border-dashed border-brand/30 bg-white/70 p-5">
        <p className="text-sm leading-7 text-muted">
          현재 블록 수: {section.blocks.length} · 종류: {section.kind} · 그룹 ID:{" "}
          {section.groupId}
        </p>
      </div>
    </>
  );
}
