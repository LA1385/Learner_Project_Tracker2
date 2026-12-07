"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useLearnerState } from "@/app/LearnerProvider";

const instructorLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/review", label: "Review Queue" },
];

const learnerLinks = [
  { href: "/activity", label: "My Activity" },
  { href: "/feedback", label: "Feedback" },
  { href: "/overview", label: "Overview" },
];

export default function PrimaryNavigation() {
  const { account, signOut } = useLearnerState();
  const [error, setError] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  if (!account) return null;
  const links = account.role === "instructor" ? instructorLinks : learnerLinks;

  function handleSignOut() {
    const result = signOut();
    if (result.error) {
      setError(result.error);
      return;
    }
    setError("");
    router.replace("/login");
  }

  return (
    <nav aria-label="Main navigation" className="space-y-2">
      <ul className="flex flex-wrap items-center gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`inline-block rounded-md px-3 py-2 text-sm font-medium ${pathname === link.href ? "bg-accent text-black" : "text-muted hover:bg-field hover:text-foreground"}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <button type="button" onClick={handleSignOut} className="rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-field hover:text-foreground">
            Sign out
          </button>
        </li>
      </ul>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
    </nav>
  );
}
