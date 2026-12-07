export type Assignment = {
  id: string;
  day: number;
  title: string;
  requirements: string;
  opensAt: number;
  dueAt: number;
};

const dayMs = 24 * 60 * 60 * 1000;
const schedule = [
  ["Project brief", "Submit a link to your project brief. Identify the users and describe the problem they face."],
  ["User stories", "Submit a link to your user stories with acceptance criteria for the highest priority story."],
  ["Wireframes", "Submit a link to the wireframes for your main user flow."],
  ["Prototype", "Submit a link to your prototype and include the steps to try the main flow."],
] as const;

const deadlineFormat = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

export function firstDemoDay(now: number) {
  // Two deadlines have passed by the time a fresh demo opens. Today is Day 3.
  return Math.floor((now + 60 * 60 * 1000) / dayMs) * dayMs - 2 * dayMs - 60 * 60 * 1000;
}

export function makeAssignments(firstDay: number): Assignment[] {
  return schedule.map(([title, requirements], index) => {
    const opensAt = firstDay + index * dayMs;
    return {
      id: `day-${index + 1}`,
      day: index + 1,
      title,
      requirements,
      opensAt,
      dueAt: opensAt + 21 * 60 * 60 * 1000,
    };
  });
}

export function formatDeadline(timestamp: number) {
  return `${deadlineFormat.format(timestamp)} WAT`;
}
