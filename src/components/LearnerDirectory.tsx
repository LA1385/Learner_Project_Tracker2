"use client";

import { useState } from "react";
import LearnerCard, { type LearnerSummary } from "@/components/LearnerCard";
import { isAtRisk } from "@/lib/submission";

const filters = [
  { value: "all", label: "All" },
  { value: "on-track", label: "On track" },
  { value: "at-risk", label: "At risk" },
] as const;

type LearnerFilter = (typeof filters)[number]["value"];

export default function LearnerDirectory({ learners }: { learners: LearnerSummary[] }) {
  const [filter, setFilter] = useState<LearnerFilter>("all");
  const [sortByRate, setSortByRate] = useState(false);
  const visible = learners.filter(({ rate }) => {
    if (filter === "at-risk") return isAtRisk(rate);
    if (filter === "on-track") return rate !== null && !isAtRisk(rate);
    return true;
  });

  if (sortByRate) {
    visible.sort((left, right) => (left.rate ?? 101) - (right.rate ?? 101));
  }

  return (
    <section aria-labelledby="directory-heading" className="space-y-3">
      <h2 id="directory-heading" className="text-xl font-semibold">Learner directory</h2>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter learners">
          {filters.map(({ label, value }) => (
            <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value}
              className={`rounded-md border border-border px-3 py-2 text-sm font-medium ${filter === value ? "bg-accent text-black" : "bg-field text-muted hover:text-foreground"}`}>
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={sortByRate} onChange={(event) => setSortByRate(event.target.checked)} />
          Lowest submission rate first
        </label>
      </div>
      {visible.length === 0 ? (
        <p className="text-muted">No learners match this filter.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((learner) => <li key={learner.id}><LearnerCard learner={learner} /></li>)}
        </ul>
      )}
    </section>
  );
}
