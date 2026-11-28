import StatusBadge from "@/components/StatusBadge";
import type { Learner } from "@/lib/learner";
import {
  calculateSubmissionRate,
  formatRate,
  isAtRisk,
} from "@/lib/submission";

type LearnerCardProps = {
  learner: Learner;
};

export default function LearnerCard({ learner }: LearnerCardProps) {
  const submissionRate = calculateSubmissionRate(learner.days);
  const atRisk = isAtRisk(submissionRate);
  // Newly registered learners have contact details but no day record yet.
  const rate =
    submissionRate === null &&
    learner.phone !== undefined 
      ? "0%"
      : formatRate(submissionRate);
  const status = atRisk ? "at-risk" : "on-track";

  return (
    <article className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
      <div>
        <h2 className="font-medium text-slate-900">{learner.name}</h2>
        <p className="mt-1 text-sm text-slate-600">Submission rate: {rate}</p>
      </div>
      <StatusBadge status={status} />
    </article>
  );
}
