import type { Learner } from "@/lib/learner";
import {
  calculateSubmissionRate,
  isAtRisk,
} from "@/lib/submission";

type DashboardProps = {
  learners: Learner[];
  selectedDay: number;
};

export default function Dashboard({
  learners,
  selectedDay,
}: DashboardProps) {
  const learnerCount = learners.length;
  const atRiskCount = learners.filter((learner) =>
    isAtRisk(calculateSubmissionRate(learner.days)),
  ).length;
  const learnersWithSelectedDay = learners.filter(
    (learner) => learner.days.length >= selectedDay,
  );
  const submittedCount = learnersWithSelectedDay.filter(
    (learner) => learner.days[selectedDay - 1].submitted,
  ).length;

  return (
    <section aria-labelledby="dashboard-heading">
      <h2
        id="dashboard-heading"
        className="mb-4 text-xl font-semibold text-slate-900"
      >
        Dashboard
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        <article className="rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="text-sm text-slate-600">Learners</h3>
          <p className="mt-1 text-2xl font-semibold">{learnerCount}</p>
        </article>
        <article className="rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="text-sm text-slate-600">At risk</h3>
          <p className="mt-1 text-2xl font-semibold">{atRiskCount}</p>
        </article>
        <article className="rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="text-sm text-slate-600">Submissions</h3>
          <p className="mt-1 font-medium">
            Submitted on Day {selectedDay}: {submittedCount} of{" "}
            {learnersWithSelectedDay.length}
          </p>
        </article>
      </div>
    </section>
  );
}
