"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLearnerState } from "@/app/LearnerProvider";
import { demoAccounts, demoPassword, homeFor } from "@/lib/learner";

export default function LoginPage() {
  const { account, ready, signIn } = useLearnerState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (account) router.replace(homeFor(account.role));
  }, [account, router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(signIn(email, password).error ?? "");
  }

  if (!ready || account) return <p role="status" className="text-muted">Loading your demo session…</p>;

  return (
    <section className="mx-auto max-w-md space-y-5">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <form noValidate onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-border bg-surface p-5">
        <label className="block text-sm font-medium">
          Email
          <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)}
            required className="mt-1 block w-full rounded-md border border-border bg-field px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)}
            required className="mt-1 block w-full rounded-md border border-border bg-field px-3 py-2" />
        </label>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <button type="submit" className="rounded-md bg-accent px-4 py-2 font-semibold text-black hover:brightness-110">Sign in</button>
      </form>
      <details className="rounded-lg border border-border bg-surface p-4 text-sm text-muted">
        <summary className="cursor-pointer font-medium text-foreground">Demo accounts</summary>
        <p className="mt-2">Use the same browser for both roles. This demo stores sample work in this browser.</p>
        <p className="mt-2">Password for all demo accounts: <code>{demoPassword}</code></p>
        <ul className="mt-2 space-y-1">
          {demoAccounts.map((entry) => (
            <li key={entry.id}><span className="capitalize">{entry.role}</span> · <code>{entry.email}</code></li>
          ))}
        </ul>
      </details>
    </section>
  );
}
