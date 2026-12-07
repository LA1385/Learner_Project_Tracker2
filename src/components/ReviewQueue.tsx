"use client";

import { useState, type FormEvent } from "react";
import { useLearnerState } from "@/app/LearnerProvider";
import { learners } from "@/lib/learner";
import type { Submission } from "@/lib/submission";

function FeedbackForm({ submission }: { submission: Submission }) {
  const { saveFeedback } = useLearnerState();
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const result = await saveFeedback(submission.learnerId, submission.assignmentId, feedback);
    setError(result.error ?? "");
    setSaving(false);
  }

  return (
    <form noValidate onSubmit={handleSave} className="space-y-3">
      <label htmlFor="submission-feedback" className="block text-sm font-medium">Feedback</label>
      <textarea id="submission-feedback" required value={feedback} onChange={(event) => setFeedback(event.target.value)}
        aria-invalid={Boolean(error)} aria-describedby={error ? "feedback-error" : undefined} rows={5}
        className="block w-full rounded-md border border-border bg-field p-3 text-foreground" />
      {error && <p id="feedback-error" role="alert" className="text-sm text-danger">{error}</p>}
      <button type="submit" disabled={saving}
        className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-black hover:brightness-110 disabled:opacity-60">
        {saving ? "Saving…" : "Save feedback"}
      </button>
    </form>
  );
}

export default function ReviewQueue() {
  const { submissions, assignments } = useLearnerState();
  const [selectedKey, setSelectedKey] = useState("");
  const queue = submissions.filter((entry) => !entry.feedback).map((entry) => ({
    key: `${entry.learnerId}-${entry.assignmentId}`,
    entry,
    learner: learners.find((learner) => learner.id === entry.learnerId),
    assignment: assignments.find((assignment) => assignment.id === entry.assignmentId),
  }));

  const selected = queue.find((item) => item.key === selectedKey);

  return (
    <section aria-labelledby="review-heading" className="space-y-5">
      <h1 id="review-heading" className="text-2xl font-semibold">Review Queue</h1>
      {queue.length === 0 ? (
        <p className="rounded-lg border border-border bg-surface p-4 text-muted">There are no submissions awaiting review.</p>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <section aria-labelledby="awaiting-review-heading" className="space-y-3">
            <h2 id="awaiting-review-heading" className="text-xl font-semibold">Awaiting review</h2>
            <ul className="space-y-2">
              {queue.map((item) => (
                <li key={item.key}>
                  <button type="button" onClick={() => setSelectedKey(item.key)} aria-pressed={selectedKey === item.key}
                    className={`w-full rounded-lg border border-border p-4 text-left ${selectedKey === item.key ? "bg-accent text-black" : "bg-surface hover:bg-field"}`}>
                    <span className="block font-semibold">{item.learner?.name}</span>
                    <span className="block text-sm">Day {item.assignment?.day} · {item.assignment?.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section aria-label="Submission details" className="space-y-4 rounded-lg border border-border bg-surface p-5">
            {selected ? (
              <>
                <h2 className="text-xl font-semibold">{selected.learner?.name} · Day {selected.assignment?.day}</h2>
                <a href={selected.entry.link} target="_blank" rel="noreferrer" className="block break-all text-gold underline">
                  Open submitted link
                </a>
                <p className="text-sm text-muted">{selected.assignment?.requirements}</p>
                <FeedbackForm key={selected.key} submission={selected.entry} />
              </>
            ) : (
              <p className="text-muted">Select a submission from the queue to review it.</p>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
