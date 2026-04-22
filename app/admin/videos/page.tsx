import { VideoAdmin } from "@/components/video-admin";
import { videos } from "@/lib/content";

export default function AdminVideosPage() {
  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Videos</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          영상 메타데이터 관리
        </h1>
      </section>
      <VideoAdmin videos={videos} />
    </div>
  );
}
