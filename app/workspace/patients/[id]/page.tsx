import Link from "next/link";
import { notFound } from "next/navigation";
import { findPatient, getPatientSessions } from "@/lib/content";

export default async function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const patient = findPatient(id);

  if (!patient) {
    notFound();
  }

  const sessions = getPatientSessions(patient.id);

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Patient Detail</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          {patient.name}
        </h1>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-muted">
          {patient.amputationLevel} · {patient.goal}
        </p>
      </section>
      <section className="glass-panel rounded-[2rem] p-6">
        <p className="text-sm font-semibold text-brand">세션 기록</p>
        <div className="mt-5 grid gap-4">
          {sessions.map((session) => (
            <Link
              key={session.id}
              href={`/workspace/sessions/${session.id}`}
              className="rounded-[1.5rem] border border-line bg-white/80 p-5"
            >
              <p className="text-sm font-semibold text-brand">{session.status}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                {session.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted">{session.note}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
