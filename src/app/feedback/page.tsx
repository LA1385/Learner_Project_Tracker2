"use client";

import { useLearnerState } from "@/app/LearnerProvider";
import StatusBadge from "@/components/StatusBadge";
import TrackerAccess from "@/components/TrackerAccess";
import { statusOf } from "@/lib/submission";

function FeedbackList() {
  const { assignments, submissions } = useLearnerState();

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Feedback</h1>
      {submissions.length === 0 ? (
        <p className="text-muted">Your submitted work and feedback will appear here.</p>
      ) : (
        <ul className="space-y-3">
          {assignments.map((assignment) => {
            const submission = submissions.find((item) => item.assignmentId === assignment.id);
            if (!submission) return null;

            return (
              <li key={assignment.id} className="space-y-3 rounded-lg border border-border bg-surface p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="font-semibold">Day {assignment.day} · {assignment.title}</h2>
                  <StatusBadge status={statusOf(submission)} />
                </div>
                <a href={submission.link} target="_blank" rel="noreferrer" className="text-sm text-gold underline">Open your submitted link</a>
                {submission.feedback ? (
                  <p className="whitespace-pre-wrap break-words">{submission.feedback}</p>
                ) : (
                  <p className="text-sm text-muted">Not yet reviewed.</p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function FeedbackPage() {
  return <TrackerAccess role="learner"><FeedbackList /></TrackerAccess>;
}
