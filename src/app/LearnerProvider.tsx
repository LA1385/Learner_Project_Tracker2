"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { learners as sampleLearners } from "@/lib/learner";
import type { Learner } from "@/lib/learner";

type LearnerContextValue = {
  learners: Learner[];
  selectedDay: number;
  setSelectedDay: (dayNumber: number) => void;
  toggleSubmitted: (learnerId: number, dayNumber: number) => void;
  addLearner: (newLearner: Learner) => void;
  saveFeedback: (
    learnerId: number,
    dayNumber: number,
    feedback: string,
  ) => void;
};

const LearnerContext = createContext<LearnerContextValue | null>(null);

type LearnerProviderProps = {
  children: ReactNode;
};

export default function LearnerProvider({
  children,
}: LearnerProviderProps) {
  const [learners, setLearners] = useState<Learner[]>(sampleLearners);
  const [selectedDay, setSelectedDay] = useState(1);

  function toggleSubmitted(learnerId: number, dayNumber: number) {
    const dayIndex = dayNumber - 1;

    // New learner and day objects let React detect the update.
    setLearners((currentLearners) =>
      currentLearners.map((learner) => {
        if (learner.id !== learnerId || !learner.days[dayIndex]) {
          return learner;
        }

        const newDays = learner.days.map((day, index) =>
          index === dayIndex ? { ...day, submitted: !day.submitted } : day,
        );

        return { ...learner, days: newDays };
      }),
    );
  }

  function addLearner(newLearner: Learner) {
    // A new array lets React detect the added learner.
    setLearners((currentLearners) => [...currentLearners, newLearner]);
  }

  function saveFeedback(
    learnerId: number,
    dayNumber: number,
    feedback: string,
  ) {
    const dayIndex = dayNumber - 1;

    // New learner and day objects let React detect the saved feedback.
    setLearners((currentLearners) =>
      currentLearners.map((learner) => {
        if (learner.id !== learnerId || !learner.days[dayIndex]) {
          return learner;
        }

        const newDays = learner.days.map((day, index) =>
          index === dayIndex ? { ...day, reviewed: true, feedback } : day,
        );

        return { ...learner, days: newDays };
      }),
    );
  }

  const contextValue: LearnerContextValue = {
    learners,
    selectedDay,
    setSelectedDay,
    toggleSubmitted,
    addLearner,
    saveFeedback,
  };

  return (
    <LearnerContext.Provider value={contextValue}>
      {children}
    </LearnerContext.Provider>
  );
}

export function useLearnerState() {
  const context = useContext(LearnerContext);

  if (context === null) {
    throw new Error("useLearnerState must be used inside LearnerProvider.");
  }

  return context;
}
