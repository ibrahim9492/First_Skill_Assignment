"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { curatedCategories } from "@/lib/catalog";

const Header = () => {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const navLinks = useMemo(
    () => [
      { href: "/", label: "Home" },
      ...curatedCategories.map((category) => ({
        href: `/#${category.anchor}`,
        label: category.title,
      })),
    ],
    []
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;
    window.open(`https://www.imdb.com/find/?q=${encodeURIComponent(query)}&s=tt`, "_blank");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[var(--color-elevated)]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
          >
            {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold tracking-wide text-white">
            <span className="rounded-full bg-brand-red px-2 py-0.5 text-sm font-bold uppercase">SB</span>
            StoryBit Stream
          </Link>
        </div>
        <nav
          id="primary-navigation"
          role="navigation"
          className="hidden gap-6 text-sm text-white/80 md:flex"
        >
          {navLinks.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : false;
            return (
              <Link key={link.href} href={link.href} className={`transition-colors hover:text-white ${isActive ? "text-white" : ""}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <form
          role="search"
          aria-label="Search IMDb"
          onSubmit={handleSubmit}
          className="flex w-full max-w-xs items-center rounded-full bg-white/10 px-4 py-2 text-sm text-white"
        >
          <MagnifyingGlassIcon className="mr-2 h-5 w-5 text-white/70" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search IMDb"
            className="w-full bg-transparent text-white placeholder:text-white/60 focus:outline-none"
          />
        </form>
      </div>
      {open && (
        <div className="md:hidden">
          <div className="mx-auto w-full max-w-7xl px-6 pb-4">
            <div className="rounded-2xl bg-white/5 p-4">
              <div className="grid gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
