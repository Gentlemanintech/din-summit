"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { authClient } from "@/lib/auth-client";

function useActive(href: string, exact?: boolean) {
  const path = usePathname();
  return exact ? path === href : path === href || path.startsWith(href + "/");
}

export function NavLink({ href, exact, count, children }: { href: string; exact?: boolean; count?: number; children: ReactNode }) {
  const active = useActive(href, exact);
  return (
    <Link href={href} className="nav" aria-current={active ? "page" : undefined}>
      {children}
      {!!count && <span className="count" aria-label={`${count} waiting`}>{count}</span>}
    </Link>
  );
}

export function TabLink({ href, exact, count, icon, children }: { href: string; exact?: boolean; count?: number; icon: string; children: ReactNode }) {
  const active = useActive(href, exact);
  return (
    <Link href={href} aria-current={active ? "page" : undefined}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
      {children}
      {!!count && <span className="count">{count}</span>}
    </Link>
  );
}

export function SignOut({ className }: { className?: string }) {
  const router = useRouter();
  return (
    <button type="button" className={className} onClick={async () => { await authClient.signOut(); router.push("/sign-in"); router.refresh(); }}>
      Sign out
    </button>
  );
}
