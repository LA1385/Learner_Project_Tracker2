"use client";

import { useLearnerState } from "@/app/LearnerProvider";
import StatusBadge from "@/components/StatusBadge";
import TrackerAccess from "@/components/TrackerAccess";
import { formatDeadline } from "@/lib/assignment";
import { statusOf } from "@/lib/submission";

function LearnerOverview() {
  const { assignments, submissions, now } = useLearnerState();

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Overview</h1>
      <ul className="space-y-3">
        {assignments.map((assignment) => (
          <li key={assignment.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4">
            <div>
              <h2 className="font-semibold">Day {assignment.day} · {assignment.title}</h2>
              <p className="text-sm text-muted">
                {assignment.opensAt > now ? "Opens " + formatDeadline(assignment.opensAt) : "Due " + formatDeadline(assignment.dueAt)}
              </p>
            </div>
            <StatusBadge status={statusOf(submissions.find((item) => item.assignmentId === assignment.id))} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function OverviewPage() {
  return <TrackerAccess role="learner"><LearnerOverview /></TrackerAccess>;
}
