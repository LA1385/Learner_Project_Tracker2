export type Role = "instructor" | "learner";

export const demoAccounts = [
  { id: "instructor", name: "Jordan Lee", email: "instructor@techdojo.example", role: "instructor" },
  { id: "maya", name: "Maya Okafor", email: "maya@techdojo.example", role: "learner" },
  { id: "sam", name: "Sam Adeyemi", email: "sam@techdojo.example", role: "learner" },
  { id: "amara", name: "Amara Bello", email: "amara@techdojo.example", role: "learner" },
] as const;

export type Account = (typeof demoAccounts)[number];
export const learners = demoAccounts.filter((account) => account.role === "learner");
export const demoPassword = "tracker-demo";

export function homeFor(role: Role) {
  return role === "learner" ? "/activity" : "/";
}
