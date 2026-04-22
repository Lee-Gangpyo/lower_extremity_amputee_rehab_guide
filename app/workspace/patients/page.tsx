import Link from "next/link";
import { demoPatients } from "@/lib/content";

export default function PatientsPage() {
  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Patients</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          환자 목록
        </h1>
      </section>
      <div className="grid gap-4">
        {demoPatients.map((patient) => (
          <Link
            key={patient.id}
            href={`/workspace/patients/${patient.id}`}
            className="glass-panel rounded-[1.75rem] p-6 transition hover:border-brand"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-semibold text-ink">
                  {patient.name}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {patient.amputationLevel} · {patient.goal}
                </p>
              </div>
              <p className="rounded-full border border-line bg-white/80 px-3 py-1 text-sm font-semibold text-brand">
                {patient.riskLabel}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
