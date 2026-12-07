"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useLearnerState } from "@/app/LearnerProvider";
import { homeFor, type Role } from "@/lib/learner";

export default function TrackerAccess({ role, children }: { role: Role; children: ReactNode }) {
  const { account, ready } = useLearnerState();
  const router = useRouter();

  useEffect(() => {
    if (ready && !account) router.replace("/login");
  }, [account, ready, router]);

  if (!ready || !account) return <p role="status" className="text-muted">Loading your demo session…</p>;

  if (account.role !== role) {
    return (
      <section className="space-y-3">
        <h1 className="text-2xl font-semibold">Access refused</h1>
        <p className="text-muted">This page is available to {role === "instructor" ? "the instructor" : "learners"}.</p>
        <Link className="text-gold underline" href={homeFor(account.role)}>Return to your area</Link>
      </section>
    );
  }

  return children;
}
