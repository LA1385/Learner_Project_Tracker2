export type LearnerStatus = "on-track" | "at-risk";

type StatusBadgeProps = {
  status: LearnerStatus;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`rounded px-2 py-1 text-xs ${
        status === "on-track"
          ? "bg-green-950/60 text-success"
          : "bg-field text-gold"
      }`}
    >
      {status === "on-track" ? "On track" : "At risk"}
    </span>
  );
}
