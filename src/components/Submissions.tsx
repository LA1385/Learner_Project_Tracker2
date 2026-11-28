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
        className="mb-4 text-xl font-semibold text-slate-900"
      >
        Submissions
      </h2>
      <label
        htmlFor="selected-day"
        className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-700"
      >
        Selected day
        <select
          id="selected-day"
          value={selectedDay}
          onChange={(event) => onSelectedDayChange(Number(event.target.value))}
          className="rounded-md border border-slate-300 bg-white px-3 py-2"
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
          // Newly registered learners have contact details but no day record yet.
          const rate =
            submissionRate === null &&
            learner.phone !== undefined &&
            learner.cohort !== undefined
              ? "0%"
              : formatRate(submissionRate);

          return (
            <li
              key={learner.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4"
            >
              <div>
                <h3 className="font-medium text-slate-900">{learner.name}</h3>
                {day ? (
                  <p className="mt-1 text-sm text-slate-600">
                    {day.submitted ? "Submitted" : "Not submitted"}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-slate-600">
                    No record for this day
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm text-slate-600">
                  Submission rate: {rate}
                </p>
                <span
                  className={`rounded px-2 py-1 text-xs ${
                    atRisk
                      ? "bg-amber-50 text-amber-700"
                      : "bg-green-50 text-green-700"
                  }`}
                >
                  {atRisk ? "At risk" : "On track"}
                </span>
                {day ? (
                  <button
                    type="button"
                    onClick={() => toggleSubmitted(learner.id, selectedDay)}
                    className="rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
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
