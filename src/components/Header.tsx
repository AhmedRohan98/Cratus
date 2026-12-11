"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { navLinks, type NavLink } from "@/lib/data";
import { Button } from "./Button";
import { Logo } from "./Logo";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SolutionsDropdown({
  link,
  pathname,
  mobile = false,
  onSelect,
}: {
  link: NavLink;
  pathname: string;
  mobile?: boolean;
  onSelect?: () => void;
}) {
  const [mode, setMode] = useState<"closed" | "hover" | "pinned">("closed");
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const open = mode !== "closed";
  const active = isActivePath(pathname, link.href);
  const destinations = [
    {
      href: link.href,
      label: "Solutions overview",
      description: "Explore the full cabinet range",
    },
    ...(link.children ?? []),
  ];

  useEffect(() => {
    if (!open) return;
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setMode("closed");
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={(event) => {
        if (!mobile && event.pointerType === "mouse") {
          setMode((current) => current === "closed" ? "hover" : current);
        }
      }}
      onPointerLeave={(event) => {
        if (!mobile && event.pointerType === "mouse" && !rootRef.current?.contains(document.activeElement)) {
          setMode((current) => current === "hover" ? "closed" : current);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMode("closed");
      }}
      onKeyDown={(event) => {
        if (!open || event.key !== "Escape") return;
        event.stopPropagation();
        setMode("closed");
        triggerRef.current?.focus();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setMode((current) => current === "pinned" ? "closed" : "pinned")}
        className={`flex items-center gap-2 rounded-md px-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${
          mobile ? "w-full justify-between py-3 text-base" : "whitespace-nowrap py-2 text-sm"
        } ${open || active ? "bg-white/8 text-accent-soft" : "text-white/85 hover:bg-white/5 hover:text-white"}`}
      >
        {link.label}
        <svg
          viewBox="0 0 20 20"
          className={`size-4 shrink-0 fill-none stroke-current motion-safe:transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="m5 8 5 5 5-5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className={mobile ? "px-1 pt-2 pb-1" : "absolute top-full left-1/2 z-50 w-120 -translate-x-1/2 pt-3"}
      >
        <ul className={`grid gap-1.5 rounded-xl border border-white/12 bg-steel-deep p-2 ${
          mobile ? "bg-white/4" : "grid-cols-2 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
        }`}>
          {destinations.map((destination, index) => {
            const overview = index === 0;
            const selected = pathname === destination.href;
            return (
              <li key={destination.href} className={overview ? "col-span-full" : ""}>
                <Link
                  href={destination.href}
                  aria-current={selected ? "page" : undefined}
                  onClick={() => {
                    setMode("closed");
                    onSelect?.();
                  }}
                  className={`group flex h-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-white transition-colors focus-visible:outline-2 focus-visible:outline-accent-soft ${
                    overview ? "border border-accent/35 bg-accent/12 hover:bg-accent/20" : "hover:bg-white/8"
                  } ${selected ? "ring-1 ring-inset ring-accent-soft/60" : ""}`}
                >
                  <span>
                    <span className={`block text-sm font-semibold ${overview || selected ? "text-accent-soft" : ""}`}>
                      {destination.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-white/65">
                      {destination.description}
                    </span>
                  </span>
                  <span aria-hidden="true" className={`shrink-0 text-accent-soft ${overview || selected ? "" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}>
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-steel-deep/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.25)]" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <div className="relative z-10">
          <Logo priority />
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            if (link.children?.length) {
              return (
                <SolutionsDropdown key={`${link.href}:${pathname}`} link={link} pathname={pathname} />
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-sm px-3 py-2 text-sm transition-colors ${
                  active ? "text-brand-red" : "text-white/75 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/request-a-meeting">Schedule a Meeting</Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-sm border border-white/30 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          <span
            className={`h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        className={`max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-steel-deep lg:hidden ${open ? "block" : "hidden"}`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => {
            if (link.children?.length) {
              return (
                <SolutionsDropdown
                  key={`${link.href}:${pathname}:${open}`}
                  link={link}
                  pathname={pathname}
                  onSelect={() => setOpen(false)}
                  mobile
                />
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-sm px-3 py-3 text-base text-white/85 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Button href="/request-a-meeting" className="w-full">
              Schedule a Meeting
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
