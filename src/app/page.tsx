"use client";

import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import LearnerDirectory from "@/components/LearnerDirectory";
import Submissions from "@/components/Submissions";
import TrackerAccess from "@/components/TrackerAccess";
import { learners } from "@/lib/learner";
import { calculateSubmissionRate } from "@/lib/submission";
import { useLearnerState } from "./LearnerProvider";

function InstructorDashboard() {
  const { assignments, submissions, now } = useLearnerState();
  const [selectedId, setSelectedId] = useState("");
  const selected = assignments.find((assignment) => assignment.id === selectedId) ?? assignments[0];
  const summaries = learners.map((learner) => ({
    ...learner,
    rate: calculateSubmissionRate(assignments, submissions.filter((entry) => entry.learnerId === learner.id), now),
  }));

  return (
    <div className="space-y-8">
      <Dashboard learners={summaries} selectedDay={selected.day}
        submittedCount={submissions.filter((entry) => entry.assignmentId === selected.id).length} />
      <LearnerDirectory learners={summaries} />
      <Submissions learners={summaries} assignments={assignments} submissions={submissions}
        selectedId={selected.id} onSelectedChange={setSelectedId} />
    </div>
  );
}

export default function Home() {
  return <TrackerAccess role="instructor"><InstructorDashboard /></TrackerAccess>;
}
