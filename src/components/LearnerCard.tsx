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
  const rate = formatRate(submissionRate);
  const status = atRisk ? "at-risk" : "on-track";

  return (
    <article className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-4">
      <div>
        <h2 className="font-medium text-foreground">{learner.name}</h2>
        <p className="mt-1 text-sm text-muted">Submission rate: {rate}</p>
      </div>
      <StatusBadge status={status} />
    </article>
  );
}
