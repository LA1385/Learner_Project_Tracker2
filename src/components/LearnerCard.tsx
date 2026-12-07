import StatusBadge from "@/components/StatusBadge";
import { formatRate, isAtRisk } from "@/lib/submission";

export type LearnerSummary = {
  id: string;
  name: string;
  rate: number | null;
};

export default function LearnerCard({ learner }: { learner: LearnerSummary }) {
  return (
    <article className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4">
      <div>
        <h3 className="font-medium">{learner.name}</h3>
        <p className="mt-1 text-sm text-muted">Submission rate: {formatRate(learner.rate)}</p>
        {learner.rate === null && <p className="text-xs text-muted">No assignments due yet</p>}
      </div>
      {learner.rate !== null && <StatusBadge status={isAtRisk(learner.rate) ? "At risk" : "On track"} />}
    </article>
  );
}
