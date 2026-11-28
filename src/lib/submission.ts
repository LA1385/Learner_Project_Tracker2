import type { Day } from "@/lib/learner";

export function calculateSubmissionRate(days: Day[]): number | null {
  if (days.length === 0) {
    return null;
  }

  const submittedDays = days.filter((day) => day.submitted).length;
  return (submittedDays / days.length) * 100;
}

export function isAtRisk(rate: number | null): boolean {
  return rate !== null && rate < 70;
}

export function formatRate(rate: number | null): string {
  if (rate === null) {
    return "0%";
  }

  return `${Number(rate.toFixed(1))}%`;
}
