"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { pillars } from "@/content/pillars";
import { articles } from "@/content/articles";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About DIN", href: "/#about" },
  { label: "Our pillars", href: "/#pillars" },
  { label: "Knowledge Hub", href: "/knowledge-hub" },
  { label: "Summit", href: "/summit" },
  { label: "Contact", href: "/contact" },
];
const searchEntries = [
  ...pillars.map((p) => ({
    title: p.title,
    description: p.description,
    href: `/${p.slug}`,
  })),
  ...articles.map((a) => ({
    title: a.title,
    description: a.summary,
    href: `/knowledge-hub/${a.slug}`,
  })),
];

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const results = searchEntries.filter((entry) =>
    `${entry.title} ${entry.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <header className="site-header site-header--summit">
        <Brand />
        <button
          className="icon-button mobile-menu"
          aria-label="Open navigation"
          onClick={() => menu.current?.showModal()}
        >
          <Menu size={22} />
        </button>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button header-search"
            aria-label="Search DIN"
            onClick={() => {
              search.current?.showModal();
              searchInput.current?.focus();
            }}
          >
            <Search size={17} aria-hidden="true" />
            <span>Search DIN…</span>
          </button>
        </div>
      </header>
      <dialog
        ref={menu}
        className="navigation-dialog"
        aria-labelledby="menu-title"
      >
        <div className="dialog-heading">
          <h2 id="menu-title">Explore DIN</h2>
          <button
            className="icon-button"
            aria-label="Close navigation"
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav aria-label="Phone navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => menu.current?.close()}
            >
              {item.label}
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </dialog>
      <dialog
        ref={search}
        className="search-dialog"
        aria-labelledby="search-title"
      >
        <div className="dialog-heading">
          <h2 id="search-title">Find your next step</h2>
          <button
            className="icon-button"
            aria-label="Close search"
            onClick={() => search.current?.close()}
          >
            <X />
          </button>
        </div>
        <label htmlFor="site-search">Search pillars and resources</label>
        <input
          ref={searchInput}
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try policy, projects or finance"
        />
        <p className="muted" role="status">
          {results.length} {results.length === 1 ? "result" : "results"}
        </p>
        <ul className="search-results">
          {results.map((entry) => (
            <li key={entry.href}>
              <Link href={entry.href} onClick={() => search.current?.close()}>
                <strong>{entry.title}</strong>
                <span>{entry.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
