import type { Learner } from "@/lib/learner";
import {
  calculateSubmissionRate,
  formatRate,
  isAtRisk,
} from "@/lib/submission";

type SubmissionsProps = {
  learners: Learner[];
  selectedDay: number;
  onSelectedDayChange: (dayNumber: number) => void;
  toggleSubmitted: (learnerId: number, dayNumber: number) => void;
};

export default function Submissions({
  learners,
  selectedDay,
  onSelectedDayChange,
  toggleSubmitted,
}: SubmissionsProps) {
  return (
    <section aria-labelledby="submissions-heading">
      <h2
        id="submissions-heading"
        className="mb-4 text-xl font-semibold text-foreground"
      >
        Submissions
      </h2>
      <label
        htmlFor="selected-day"
        className="mb-4 flex items-center gap-2 text-sm font-medium text-muted"
      >
        Selected day
        <select
          id="selected-day"
          value={selectedDay}
          onChange={(event) => onSelectedDayChange(Number(event.target.value))}
          className="rounded-md border border-border bg-field px-3 py-2 text-foreground"
        >
          {[1, 2, 3, 4, 5, 6, 7].map((dayNumber) => (
            <option key={dayNumber} value={dayNumber}>
              Day {dayNumber}
            </option>
          ))}
        </select>
      </label>
      <ul className="space-y-3">
        {learners.map((learner) => {
          const day = learner.days[selectedDay - 1];
          const submissionRate = calculateSubmissionRate(learner.days);
          const atRisk = isAtRisk(submissionRate);
          const rate = formatRate(submissionRate);

          return (
            <li
              key={learner.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-4"
            >
              <div>
                <h3 className="font-medium text-foreground">{learner.name}</h3>
                {day ? (
                  <p className="mt-1 text-sm text-muted">
                    {day.submitted ? "Submitted" : "Not submitted"}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-muted">
                    No record for this day
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm text-muted">
                  Submission rate: {rate}
                </p>
                <span
                  className={`rounded px-2 py-1 text-xs ${
                    atRisk
                      ? "bg-field text-gold"
                      : "bg-green-950/60 text-success"
                  }`}
                >
                  {atRisk ? "At risk" : "On track"}
                </span>
                {day ? (
                  <button
                    type="button"
                    onClick={() => toggleSubmitted(learner.id, selectedDay)}
                    className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-foreground hover:brightness-110"
                  >
                    {day.submitted ? "Mark not submitted" : "Mark submitted"}
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
