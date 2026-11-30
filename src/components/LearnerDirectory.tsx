"use client";

import { useState } from "react";
import LearnerCard from "@/components/LearnerCard";
import type { Learner } from "@/lib/learner";
import {
  calculateSubmissionRate,
  isAtRisk,
} from "@/lib/submission";

type LearnerDirectoryProps = {
  learners: Learner[];
};

type LearnerFilter = "all" | "on-track" | "at-risk";

export default function LearnerDirectory({
  learners,
}: LearnerDirectoryProps) {
  const [selectedFilter, setSelectedFilter] = useState<LearnerFilter>("all");
  const filteredLearners = learners.filter((learner) => {
    const atRisk = isAtRisk(calculateSubmissionRate(learner.days));

    if (selectedFilter === "at-risk") {
      return atRisk;
    }

    if (selectedFilter === "on-track") {
      return !atRisk;
    }

    return true;
  });

  return (
    <section aria-labelledby="directory-heading">
      <h2
        id="directory-heading"
        className="mb-4 text-xl font-semibold text-foreground"
      >
        Learner directory
      </h2>
      <div className="mb-4 flex gap-2" aria-label="Filter learners">
        <button
          type="button"
          onClick={() => setSelectedFilter("all")}
          aria-pressed={selectedFilter === "all"}
          className={`rounded-md border border-border px-3 py-2 text-sm ${
            selectedFilter === "all"
              ? "bg-accent font-medium text-foreground"
              : "bg-field text-muted hover:text-foreground"
          }`}
        >
          All
        </button>
        <button
          type="button"
          onClick={() => setSelectedFilter("on-track")}
          aria-pressed={selectedFilter === "on-track"}
          className={`rounded-md border border-border px-3 py-2 text-sm ${
            selectedFilter === "on-track"
              ? "bg-accent font-medium text-foreground"
              : "bg-field text-muted hover:text-foreground"
          }`}
        >
          On track
        </button>
        <button
          type="button"
          onClick={() => setSelectedFilter("at-risk")}
          aria-pressed={selectedFilter === "at-risk"}
          className={`rounded-md border border-border px-3 py-2 text-sm ${
            selectedFilter === "at-risk"
              ? "bg-accent font-medium text-foreground"
              : "bg-field text-muted hover:text-foreground"
          }`}
        >
          At risk
        </button>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLearners.map((learner) => (
          <li key={learner.id}>
            <LearnerCard learner={learner} />
          </li>
        ))}
      </ul>
    </section>
  );
}
