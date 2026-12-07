import type { Assignment } from "./assignment";

export type Submission = {
  learnerId: string;
  assignmentId: string;
  link: string;
  feedback?: string;
};

export type SubmissionStatus = "Not submitted" | "Awaiting review" | "Reviewed";

export const sampleSubmissions: Submission[] = [
  {
    learnerId: "maya",
    assignmentId: "day-1",
    link: "https://example.com/project-brief",
    feedback: "The audience is clear. Add an example of how they handle this problem today.",
  },
  {
    learnerId: "sam",
    assignmentId: "day-1",
    link: "https://example.com/sam-project-brief",
  },
  {
    learnerId: "maya",
    assignmentId: "day-2",
    link: "https://example.com/user-stories",
  },
];

export function statusOf(submission?: Submission): SubmissionStatus {
  if (!submission) return "Not submitted";
  return submission.feedback ? "Reviewed" : "Awaiting review";
}

export function findSubmission(submissions: Submission[], learnerId: string, assignmentId: string) {
  return submissions.find(
    (entry) => entry.learnerId === learnerId && entry.assignmentId === assignmentId,
  );
}

export function validActivityLink(value: string) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export function calculateSubmissionRate(assignments: Assignment[], submissions: Submission[], now: number) {
  const due = assignments.filter((assignment) => assignment.dueAt <= now);
  if (due.length === 0) return null;

  const submitted = new Set(submissions.map((submission) => submission.assignmentId));
  return due.filter((assignment) => submitted.has(assignment.id)).length / due.length * 100;
}

export function isAtRisk(rate: number | null) {
  return rate !== null && rate < 70;
}

export function formatRate(rate: number | null) {
  return `${Number((rate ?? 0).toFixed(1))}%`;
}
