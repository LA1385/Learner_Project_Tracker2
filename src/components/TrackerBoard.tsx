"use client";

import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import LearnerDirectory from "@/components/LearnerDirectory";
import RegistrationForm from "@/components/RegistrationForm";
import Submissions from "@/components/Submissions";
import { learners as sampleLearners } from "@/lib/learner";
import type { Learner } from "@/lib/learner";

export default function TrackerBoard() {
  const [learners, setLearners] = useState<Learner[]>(sampleLearners);
  const [selectedDay, setSelectedDay] = useState(1);

  function toggleSubmitted(learnerId: number, dayNumber: number) {
    setLearners((currentLearners) =>
      currentLearners.map((learner) => {
        const dayIndex = dayNumber - 1;

        if (learner.id !== learnerId || !learner.days[dayIndex]) {
          return learner;
        }

        const newDays = learner.days.map((day, index) =>
          index === dayIndex ? { ...day, submitted: !day.submitted } : day,
        );

        // React needs a new object to redraw the learner with updated days.
        return { ...learner, days: newDays };
      }),
    );
  }

  function addLearner(newLearner: Learner) {
    setLearners((currentLearners) => [...currentLearners, newLearner]);
  }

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
      <RegistrationForm learners={learners} addLearner={addLearner} />
    </div>
  );
}
