import Link from "next/link";
import { ExternalLink, PlayCircle } from "lucide-react";
import { findModel, findVideo } from "@/lib/content";
import type { ContentBlock } from "@/lib/types";
import { cn, formatPage } from "@/lib/utils";

export function ContentBlockRenderer({
  blocks,
  className,
}: {
  blocks: ContentBlock[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-5", className)}>
      {blocks.map((block, index) => {
        if (block.type === "rich_text") {
          return (
            <article
              key={`${block.type}-${index}`}
              className="glass-panel rounded-[1.75rem] p-6"
            >
              {block.title ? (
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {block.title}
                </h3>
              ) : null}
              <div className="content-rich mt-4 text-base leading-8 text-muted">
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          );
        }

        if (block.type === "warning") {
          return (
            <article
              key={`${block.type}-${index}`}
              className="rounded-[1.75rem] border border-accent/20 bg-[rgba(229,107,53,0.08)] p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-ink">
                {block.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-ink">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        }

        if (block.type === "checklist") {
          return (
            <article
              key={`${block.type}-${index}`}
              className="glass-panel rounded-[1.75rem] p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-ink">
                {block.title}
              </h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-muted">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-line bg-white/80 px-4 py-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        }

        if (block.type === "term_list") {
          return (
            <article
              key={`${block.type}-${index}`}
              className="glass-panel rounded-[1.75rem] p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-ink">
                {block.title}
              </h3>
              <div className="mt-4 grid gap-4">
                {block.terms.map((term) => (
                  <div
                    key={term.term}
                    className="rounded-2xl border border-line bg-white/80 p-4"
                  >
                    <p className="font-semibold text-ink">{term.term}</p>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {term.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          );
        }

        if (block.type === "table") {
          return (
            <article
              key={`${block.type}-${index}`}
              className="glass-panel overflow-hidden rounded-[1.75rem]"
            >
              <div className="border-b border-line bg-white/80 px-6 py-5">
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {block.title}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-brand text-white">
                    <tr>
                      {block.columns.map((column) => (
                        <th key={column} className="px-4 py-3 font-semibold">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr
                        key={`${row[0]}-${rowIndex}`}
                        className="border-b border-line/70 bg-white/70 align-top"
                      >
                        {row.map((cell) => (
                          <td key={cell} className="px-4 py-4 leading-7 text-muted">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          );
        }

        if (block.type === "figure") {
          return (
            <article
              key={`${block.type}-${index}`}
              className="glass-panel rounded-[1.75rem] p-6"
            >
              <div className="rounded-[1.5rem] border border-dashed border-brand/30 bg-[linear-gradient(135deg,_rgba(0,80,68,0.12),_rgba(229,107,53,0.08))] p-8">
                <p className="section-label">Figure Placeholder</p>
                <h3 className="mt-4 font-display text-3xl font-semibold text-ink">
                  {block.title}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
                  {block.caption}
                </p>
                <p className="mt-6 text-sm font-medium text-brand">
                  Reference: {block.reference}
                </p>
              </div>
            </article>
          );
        }

        if (block.type === "model_card") {
          const model = findModel(block.modelId);
          if (!model) {
            return null;
          }

          return (
            <article
              key={`${block.type}-${index}`}
              className="glass-panel rounded-[1.75rem] p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="section-label">Model Card</p>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-ink">
                    {model.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {model.manufacturer} · {model.category} · {formatPage(model.page)}
                  </p>
                </div>
                <Link
                  href={`/prosthetic-knees#${model.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
                >
                  모델 자세히 보기
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">{model.bestFor}</p>
            </article>
          );
        }

        const video = findVideo(block.videoId);
        if (!video) {
          return null;
        }

        return (
          <article
            key={`${block.type}-${index}`}
            className="glass-panel rounded-[1.75rem] p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-label">Video Slot</p>
                <h3 className="mt-4 font-display text-3xl font-semibold text-ink">
                  {video.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {video.audience} · {video.stage} · {formatPage(video.page)}
                </p>
              </div>
              <PlayCircle className="h-8 w-8 text-accent" />
            </div>
            <p className="mt-4 text-sm leading-7 text-muted">{video.description}</p>
            {video.youtubeUrl ? (
              <Link
                href={video.youtubeUrl}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                영상 열기
                <ExternalLink className="h-4 w-4" />
              </Link>
            ) : (
              <p className="mt-4 text-sm font-medium text-accent">
                YouTube URL은 관리자 화면에서 추후 입력할 수 있습니다.
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
