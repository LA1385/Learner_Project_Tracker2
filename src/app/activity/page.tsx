"use client";

import { useState, type FormEvent } from "react";
import { useLearnerState } from "@/app/LearnerProvider";
import StatusBadge from "@/components/StatusBadge";
import TrackerAccess from "@/components/TrackerAccess";
import { formatDeadline, type Assignment } from "@/lib/assignment";
import { statusOf, type Submission } from "@/lib/submission";

function ActivityForm({ assignment, submission }: { assignment: Assignment; submission?: Submission }) {
  const { submitWork, now } = useLearnerState();
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const result = await submitWork(assignment.id, link);
    setError(result.error ?? "");
    setSaving(false);
  }

  return (
    <section className="space-y-4 rounded-lg border border-border bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-xl font-semibold">Day {assignment.day} · {assignment.title}</h2>
        <StatusBadge status={statusOf(submission)} />
      </div>
      <p>{assignment.requirements}</p>
      <p className="text-sm text-muted">
        Due {formatDeadline(assignment.dueAt)}{assignment.dueAt <= now && " · Past deadline"}
      </p>
      {submission ? (
        <a href={submission.link} className="break-all text-gold underline" target="_blank" rel="noreferrer">Open your submitted link</a>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="space-y-3">
          <label className="block text-sm font-medium" htmlFor="activity-link">Activity link</label>
          <input id="activity-link" type="url" required value={link} onChange={(event) => setLink(event.target.value)}
            placeholder="https://…" aria-invalid={Boolean(error)} aria-describedby={error ? "activity-error" : undefined}
            className="block w-full rounded-md border border-border bg-field px-3 py-2" />
          {error && <p id="activity-error" role="alert" className="text-sm text-danger">{error}</p>}
          <button type="submit" disabled={saving}
            className="rounded-md bg-accent px-4 py-2 font-semibold text-black hover:brightness-110 disabled:opacity-60">
            {saving ? "Submitting…" : "Submit link"}
          </button>
        </form>
      )}
    </section>
  );
}

function MyActivity() {
  const { assignments, submissions, now } = useLearnerState();
  const [selectedId, setSelectedId] = useState("");
  const available = assignments.filter((assignment) => assignment.opensAt <= now);
  const assignment = available.find((item) => item.id === selectedId) ?? available.at(-1);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">My Activity</h1>
      {!assignment ? (
        <p className="text-muted">No assignment requirements are available yet.</p>
      ) : (
        <>
          <label className="flex flex-wrap items-center gap-3 text-sm">
            Assignment
            <select value={assignment.id} onChange={(event) => setSelectedId(event.target.value)}
              className="rounded-md border border-border bg-field px-3 py-2">
              {available.map((item) => <option key={item.id} value={item.id}>Day {item.day} · {item.title}</option>)}
            </select>
          </label>
          <ActivityForm key={assignment.id} assignment={assignment}
            submission={submissions.find((item) => item.assignmentId === assignment.id)} />
        </>
      )}
    </div>
  );
}

export default function ActivityPage() {
  return <TrackerAccess role="learner"><MyActivity /></TrackerAccess>;
}
