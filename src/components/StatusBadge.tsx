import type { SubmissionStatus } from "@/lib/submission";

type Status = SubmissionStatus | "On track" | "At risk";

const badgeStyles: Record<Status, string> = {
  "Not submitted": "bg-field text-muted",
  "Awaiting review": "bg-field text-gold",
  "Reviewed": "bg-green-950/60 text-success",
  "On track": "bg-green-950/60 text-success",
  "At risk": "bg-field text-gold",
};

export default function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-block rounded px-2 py-1 text-xs ${badgeStyles[status]}`}>{status}</span>;
}
