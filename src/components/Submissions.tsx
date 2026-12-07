import type { Assignment } from "@/lib/assignment";
import { findSubmission, statusOf, type Submission } from "@/lib/submission";
import StatusBadge from "./StatusBadge";

type SubmissionsProps = {
  learners: { id: string; name: string }[];
  assignments: Assignment[];
  submissions: Submission[];
  selectedId: string;
  onSelectedChange: (id: string) => void;
};

export default function Submissions({ learners, assignments, submissions, selectedId, onSelectedChange }: SubmissionsProps) {
  return (
    <section aria-labelledby="submissions-heading" className="space-y-4">
      <h2 id="submissions-heading" className="text-xl font-semibold">Submissions</h2>
      <label className="flex flex-wrap items-center gap-3 text-sm">
        Selected day
        <select value={selectedId} onChange={(event) => onSelectedChange(event.target.value)}
          className="rounded-md border border-border bg-field px-3 py-2">
          {assignments.map((assignment) => (
            <option key={assignment.id} value={assignment.id}>Day {assignment.day} · {assignment.title}</option>
          ))}
        </select>
      </label>
      <ul className="space-y-2">
        {learners.map((learner) => (
          <li key={learner.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4">
            <h3 className="font-medium">{learner.name}</h3>
            <StatusBadge status={statusOf(findSubmission(submissions, learner.id, selectedId))} />
          </li>
        ))}
      </ul>
    </section>
  );
}
