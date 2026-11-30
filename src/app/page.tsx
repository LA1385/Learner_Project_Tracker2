"use client";

import Dashboard from "@/components/Dashboard";
import LearnerDirectory from "@/components/LearnerDirectory";
import Submissions from "@/components/Submissions";
import { useLearnerState } from "./LearnerProvider";

export default function Home() {
  const {
    learners,
    selectedDay,
    setSelectedDay,
    toggleSubmitted,
  } = useLearnerState();

  return (
    <div className="space-y-8">
      <Dashboard learners={learners} selectedDay={selectedDay} />
      <LearnerDirectory learners={learners} />
      <Submissions
        learners={learners}
        selectedDay={selectedDay}
        onSelectedDayChange={setSelectedDay}
        toggleSubmitted={toggleSubmitted}
      />
    </div>
  );
}