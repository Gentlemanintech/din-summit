import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function ArrowLink({
  href,
  children,
  className = "",
  diagonal = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  diagonal?: boolean;
}) {
  const Icon = diagonal ? ArrowUpRight : ChevronRight;
  return (
    <Link href={href} className={`arrow-link ${className}`}>
      {children}
      <Icon size={20} aria-hidden="true" />
    </Link>
  );
}
