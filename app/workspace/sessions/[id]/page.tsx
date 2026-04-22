import { notFound } from "next/navigation";
import { AssessmentSessionForm } from "@/components/assessment-session-form";
import {
  assessmentTemplates,
  findPatient,
  findSession,
} from "@/lib/content";

export default async function SessionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = findSession(id);

  if (!session) {
    notFound();
  }

  const patient = findPatient(session.patientId);

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Session Detail</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          {session.title}
        </h1>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-muted">
          환자: {patient?.name} · 상태: {session.status} · 메모: {session.note}
        </p>
      </section>
      <AssessmentSessionForm
        templates={assessmentTemplates}
        initialTemplateId={session.templateId}
        initialResponses={session.initialResponses}
      />
    </div>
  );
}
