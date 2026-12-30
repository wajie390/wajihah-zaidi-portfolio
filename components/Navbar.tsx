"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, sectionSpyIds, site } from "@/data/site";
import { CloseIcon, DownloadIcon, MenuIcon } from "@/components/Icons";

function getActiveSection() {
  const offset = 240;
  let currentId = "home";

  for (const id of sectionSpyIds) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= offset) {
      currentId = id;
    }
  }

  return currentId;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [observedId, setObservedId] = useState("home");
  const isHome = pathname === "/";
  const activeId = isHome ? observedId : "projects";

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const updateActiveSection = () => {
      setObservedId(getActiveSection());
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <div className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border border-black/8 bg-white/80 px-3 shadow-[0_8px_30px_rgba(17,17,17,0.04)] backdrop-blur-md sm:px-4">
        <Link
          href="/#home"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[11px] font-medium tracking-[0.12em] text-white"
          onClick={() => setOpen(false)}
          aria-label={`${site.name} home`}
        >
          {site.initials}
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`rounded-full px-2.5 py-1.5 text-sm transition-colors ${
                  isActive ? "bg-black text-white" : "text-muted hover:text-ink"
                }`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setObservedId(item.id)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={site.resumePath}
            download={site.resumeFileName}
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            <DownloadIcon className="h-4 w-4" />
            CV
          </a>
          <Link
            href="/#contact"
            className="inline-flex rounded-full bg-black px-3.5 py-1.5 text-sm text-white transition-opacity hover:opacity-80"
            onClick={() => setObservedId("contact")}
          >
            Contact
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-black/8 bg-white px-4 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`rounded-2xl px-3 py-3 text-base ${
                    isActive ? "bg-black text-white" : "text-ink"
                  }`}
                  onClick={() => {
                    setObservedId(item.id);
                    setOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 px-3 py-3 text-sm text-ink"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-black px-3 py-3 text-sm text-white"
              onClick={() => {
                setObservedId("contact");
                setOpen(false);
              }}
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
