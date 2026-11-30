"use client";

import { useState } from "react";
import { useLearnerState } from "@/app/LearnerProvider";

type ReviewItem = {
  learnerId: number;
  learnerName: string;
  dayNumber: number;
  submitted: boolean;
  reviewed: boolean;
  feedback?: string;
};

export default function ReviewQueue() {
  const { learners, saveFeedback } = useLearnerState();
  const [selectedSubmissionKey, setSelectedSubmissionKey] = useState<
    string | null
  >(null);
  const [feedback, setFeedback] = useState("");

  const awaitingReview = learners.flatMap((learner) =>
    learner.days
      .map((day, index) => ({
        learnerId: learner.id,
        learnerName: learner.name,
        dayNumber: index + 1,
        submitted: day.submitted,
        reviewed: day.reviewed,
        feedback: day.feedback,
      }))
      .filter((item) => item.submitted && !item.reviewed),
  );
  const selectedSubmission = awaitingReview.find(
    (item) =>
      `${item.learnerId}-${item.dayNumber}` === selectedSubmissionKey,
  );

  function selectSubmission(item: ReviewItem) {
    setSelectedSubmissionKey(`${item.learnerId}-${item.dayNumber}`);
    setFeedback(item.feedback ?? "");
  }

  function saveSelectedFeedback() {
    if (selectedSubmission === undefined) {
      return;
    }

    saveFeedback(
      selectedSubmission.learnerId,
      selectedSubmission.dayNumber,
      feedback,
    );
    setSelectedSubmissionKey(null);
    setFeedback("");
  }

  return (
    <section aria-labelledby="review-heading" className="space-y-6">
      <h1 id="review-heading" className="text-2xl font-semibold">
        Submission review
      </h1>
      {awaitingReview.length === 0 ? (
        <p className="rounded-lg border border-border bg-surface p-4 text-muted">
          There are no submissions awaiting review.
        </p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="awaiting-review-heading">
            <h2
              id="awaiting-review-heading"
              className="mb-4 text-xl font-semibold"
            >
              Awaiting review
            </h2>
            <ul className="space-y-3">
              {awaitingReview.map((item) => {
                const itemKey = `${item.learnerId}-${item.dayNumber}`;

                return (
                  <li key={itemKey}>
                    <button
                      type="button"
                      onClick={() => selectSubmission(item)}
                      aria-pressed={selectedSubmissionKey === itemKey}
                      className={`w-full rounded-lg border border-border p-4 text-left ${
                        selectedSubmissionKey === itemKey
                          ? "bg-accent text-foreground"
                          : "bg-surface text-foreground hover:bg-field"
                      }`}
                    >
                      <span className="block font-medium">
                        {item.learnerName}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        Day {item.dayNumber}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            aria-labelledby="selected-submission-heading"
            className="rounded-lg border border-border bg-surface p-4"
          >
            {selectedSubmission ? (
              <>
                <h2
                  id="selected-submission-heading"
                  className="mb-2 text-xl font-semibold"
                >
                  {selectedSubmission.learnerName} - Day{" "}
                  {selectedSubmission.dayNumber}
                </h2>
                <p className="mb-4 text-sm text-muted">
                  Submission is awaiting your review.
                </p>
                <label
                  htmlFor="submission-feedback"
                  className="mb-2 block text-sm font-medium"
                >
                  Feedback
                </label>
                <textarea
                  id="submission-feedback"
                  value={feedback}
                  onChange={(event) => setFeedback(event.target.value)}
                  rows={5}
                  className="mb-4 w-full rounded-md border border-border bg-field px-3 py-2 text-foreground"
                />
                <button
                  type="button"
                  onClick={saveSelectedFeedback}
                  className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-foreground hover:brightness-110"
                >
                  Save feedback
                </button>
              </>
            ) : (
              <p className="text-muted">
                Select a submission from the queue to review it.
              </p>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
