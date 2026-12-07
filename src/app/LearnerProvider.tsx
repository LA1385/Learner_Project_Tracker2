"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { firstDemoDay, makeAssignments } from "@/lib/assignment";
import { demoAccounts, demoPassword, type Account } from "@/lib/learner";
import { findSubmission, sampleSubmissions, validActivityLink, type Submission } from "@/lib/submission";

const recordsKey = "techdojo-tracker-records-v1";
const sessionKey = "techdojo-tracker-session-v1";
const changeEvent = "techdojo-tracker-change";

type Records = { firstDay: number; submissions: Submission[] };
type ActionResult = { error?: string };
type TrackerContextValue = {
  ready: boolean;
  account: Account | undefined;
  assignments: ReturnType<typeof makeAssignments>;
  submissions: Submission[];
  now: number;
  signIn: (email: string, password: string) => ActionResult;
  signOut: () => ActionResult;
  submitWork: (assignmentId: string, input: string) => Promise<ActionResult>;
  saveFeedback: (learnerId: string, assignmentId: string, input: string) => Promise<ActionResult>;
};

const LearnerContext = createContext<TrackerContextValue | null>(null);

function readBrowserValue(key: string, session = false) {
  try {
    return (session ? window.sessionStorage : window.localStorage).getItem(key) ?? "";
  } catch {
    return "";
  }
}

function readRecords(raw: string, now: number): Records {
  try {
    const stored: Records | null = raw ? JSON.parse(raw) : null;
    if (stored && Number.isFinite(stored.firstDay) && Array.isArray(stored.submissions)) {
      return stored;
    }
  } catch {
    // A corrupt demo snapshot can be replaced by the next successful save.
  }

  return { firstDay: firstDemoDay(now), submissions: sampleSubmissions };
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  const timer = window.setInterval(onChange, 30_000);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
    window.clearInterval(timer);
  };
}

const readSession = () => readBrowserValue(sessionKey, true);
const readStoredRecords = () => readBrowserValue(recordsKey);
const readClock = () => Math.floor(Date.now() / 30_000) * 30_000;
const beforeHydration = () => null;

function currentAccount() {
  return demoAccounts.find((account) => account.id === readSession());
}

function updateSession(accountId: string) {
  try {
    if (accountId) window.sessionStorage.setItem(sessionKey, accountId);
    else window.sessionStorage.removeItem(sessionKey);
    window.dispatchEvent(new Event(changeEvent));
    return {};
  } catch {
    return { error: "Browser storage is unavailable. The demo session could not be updated." };
  }
}

async function updateRecords(
  apply: (records: Records) => { submissions: Submission[] } | { error: string },
): Promise<ActionResult> {
  function save() {
    const records = readRecords(window.localStorage.getItem(recordsKey) ?? "", Date.now());
    const result = apply(records);
    if ("error" in result) return result;

    window.localStorage.setItem(recordsKey, JSON.stringify({ ...records, ...result }));
    window.dispatchEvent(new Event(changeEvent));
    return {};
  }

  try {
    // Re-read under a browser lock when supported, so two open tabs cannot overwrite each other.
    return navigator.locks ? await navigator.locks.request(recordsKey, save) : save();
  } catch {
    return { error: "Could not save. Check that browser storage is available and try again." };
  }
}

export default function LearnerProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, readStoredRecords, beforeHydration);
  const accountId = useSyncExternalStore(subscribe, readSession, beforeHydration);
  const clock = useSyncExternalStore(subscribe, readClock, beforeHydration);
  const now = clock ?? 0;
  const account = demoAccounts.find((entry) => entry.id === accountId);
  const records = readRecords(raw ?? "", now);
  const assignments = makeAssignments(records.firstDay);
  const submissions = account?.role === "instructor"
    ? records.submissions
    : records.submissions.filter((entry) => entry.learnerId === account?.id);

  function signIn(email: string, password: string) {
    const match = demoAccounts.find((entry) => entry.email === email.trim().toLowerCase());
    if (!match || password !== demoPassword) {
      return { error: "Sign-in failed. Check the email and password and try again." };
    }

    return updateSession(match.id);
  }

  function submitWork(assignmentId: string, input: string) {
    return updateRecords((latest) => {
      const learner = currentAccount();
      if (learner?.role !== "learner") return { error: "Sign in as a learner to submit work." };

      const assignment = makeAssignments(latest.firstDay).find((item) => item.id === assignmentId);
      if (!assignment || assignment.opensAt > Date.now()) {
        return { error: "That assignment is not open for submissions." };
      }

      if (findSubmission(latest.submissions, learner.id, assignmentId)) {
        return { error: "You already submitted work for this day." };
      }

      const link = validActivityLink(input);
      if (!link) return { error: "Enter a valid link starting with https:// or http://." };

      return { submissions: [...latest.submissions, { learnerId: learner.id, assignmentId, link }] };
    });
  }

  function saveFeedback(learnerId: string, assignmentId: string, input: string) {
    return updateRecords((latest) => {
      if (currentAccount()?.role !== "instructor") return { error: "Sign in as the instructor to review work." };

      const submission = findSubmission(latest.submissions, learnerId, assignmentId);
      if (!submission || submission.feedback) {
        return { error: "This submission is no longer awaiting review." };
      }

      const feedback = input.trim();
      if (!feedback) return { error: "Write feedback before saving." };

      return {
        submissions: latest.submissions.map((entry) => entry === submission ? { ...entry, feedback } : entry),
      };
    });
  }

  return (
    <LearnerContext.Provider value={{
      ready: raw !== null && accountId !== null && clock !== null,
      account,
      assignments,
      submissions,
      now,
      signIn,
      signOut: () => updateSession(""),
      submitWork,
      saveFeedback,
    }}>
      {children}
    </LearnerContext.Provider>
  );
}

export function useLearnerState() {
  const context = useContext(LearnerContext);
  if (!context) throw new Error("useLearnerState must be used inside LearnerProvider.");
  return context;
}
