import { isAtRisk } from "@/lib/submission";

type DashboardProps = {
  learners: { rate: number | null }[];
  selectedDay: number;
  submittedCount: number;
};

export default function Dashboard({ learners, selectedDay, submittedCount }: DashboardProps) {
  const atRiskCount = learners.filter(({ rate }) => isAtRisk(rate)).length;

  return (
    <section aria-labelledby="dashboard-heading">
      <h1 id="dashboard-heading" className="mb-4 text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        <article className="rounded-lg border border-border bg-surface p-4">
          <h2 className="text-sm text-muted">Learners</h2>
          <p className="mt-1 text-2xl font-semibold">{learners.length}</p>
        </article>
        <article className="rounded-lg border border-border bg-surface p-4">
          <h2 className="text-sm text-muted">At risk</h2>
          <p className="mt-1 text-2xl font-semibold">{atRiskCount}</p>
        </article>
        <article className="rounded-lg border border-border bg-surface p-4">
          <h2 className="text-sm text-muted">Submissions</h2>
          <p className="mt-1 font-medium">Submitted on Day {selectedDay}: {submittedCount} of {learners.length}</p>
        </article>
      </div>
    </section>
  );
}
