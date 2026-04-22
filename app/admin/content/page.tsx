import { ContentAdmin } from "@/components/content-admin";
import { guideParts, referenceCollection } from "@/lib/content";

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Content</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          가이드 콘텐츠 관리
        </h1>
      </section>
      <ContentAdmin parts={guideParts} referenceCollection={referenceCollection} />
    </div>
  );
}
