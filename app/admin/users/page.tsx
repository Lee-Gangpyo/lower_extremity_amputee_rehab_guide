import { roleAssignments } from "@/lib/content";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Users</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          역할 관리
        </h1>
      </section>
      <section className="glass-panel rounded-[2rem] overflow-hidden">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-brand text-white">
            <tr>
              <th className="px-4 py-3">이메일</th>
              <th className="px-4 py-3">역할</th>
              <th className="px-4 py-3">메모</th>
            </tr>
          </thead>
          <tbody>
            {roleAssignments.map((assignment) => (
              <tr key={assignment.email} className="border-b border-line bg-white/80">
                <td className="px-4 py-4 text-muted">{assignment.email}</td>
                <td className="px-4 py-4 font-semibold text-ink">{assignment.role}</td>
                <td className="px-4 py-4 text-muted">{assignment.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
