import { AssessmentAdmin } from "@/components/assessment-admin";
import { assessmentTemplates } from "@/lib/content";

export default function AdminAssessmentsPage() {
  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Assessments</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          평가 템플릿 관리
        </h1>
      </section>
      <AssessmentAdmin templates={assessmentTemplates} />
    </div>
  );
}
