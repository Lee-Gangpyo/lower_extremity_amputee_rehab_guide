"use client";

import { useState } from "react";
import type { VideoResource } from "@/lib/types";

export function VideoAdmin({ videos }: { videos: VideoResource[] }) {
  const [selectedVideoId, setSelectedVideoId] = useState(videos[0]?.id);
  const video = videos.find((candidate) => candidate.id === selectedVideoId);

  if (!video) {
    return null;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
      <aside className="glass-panel rounded-[2rem] p-5">
        <p className="section-label">Video Metadata</p>
        <div className="mt-5 space-y-2">
          {videos.map((candidate) => (
            <button
              key={candidate.id}
              type="button"
              onClick={() => setSelectedVideoId(candidate.id)}
              className={`w-full rounded-2xl px-4 py-3 text-left text-sm ${
                selectedVideoId === candidate.id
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
        <p className="section-label">Video Slot Editor</p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
          {video.title}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-muted">
            단계
            <input
              defaultValue={video.stage}
              className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none"
            />
          </label>
          <label className="text-sm font-medium text-muted">
            대상
            <input
              defaultValue={video.audience}
              className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none"
            />
          </label>
        </div>
        <label className="mt-4 block text-sm font-medium text-muted">
          YouTube URL
          <input
            defaultValue={video.youtubeUrl ?? ""}
            placeholder="향후 QR 해석 또는 수동 입력"
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none"
          />
        </label>
        <label className="mt-4 block text-sm font-medium text-muted">
          설명
          <textarea
            defaultValue={video.description}
            className="mt-2 min-h-36 w-full rounded-[1.5rem] border border-line bg-white px-4 py-3 text-ink outline-none"
          />
        </label>
      </section>
    </div>
  );
}
