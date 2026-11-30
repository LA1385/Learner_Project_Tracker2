"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/review", label: "Review" },
  { href: "/register", label: "Register" },
];

export default function PrimaryNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      <ul className="flex flex-wrap gap-2">
        {navigationLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={
                pathname === link.href
                  ? "rounded-md bg-accent px-3 py-2 text-sm font-medium text-foreground"
                  : "rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-field hover:text-foreground"
              }
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
