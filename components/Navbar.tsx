"use client";

import { motion, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DownloadIcon } from "@/components/Icons";
import { Monogram, pad } from "@/components/ui";
import { navItems, sectionSpyIds, site } from "@/data/site";

function getActiveSection() {
  const offset = window.innerHeight * 0.35;
  let currentId = "home";

  for (const id of sectionSpyIds) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= offset) {
      currentId = id;
    }
  }

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    currentId = "contact";
  }

  return currentId;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [observedId, setObservedId] = useState("home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const isHome = pathname === "/";
  const activeId = isHome ? observedId : pathname.startsWith("/projects") ? "projects" : "";

  useEffect(() => {
    if (!isHome) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setObservedId(getActiveSection()));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;

    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current || !toggleRef.current) return;

      const focusable = [
        toggleRef.current,
        ...menuRef.current.querySelectorAll<HTMLElement>("a"),
      ];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const select = (id: string) => {
    setObservedId(id);
    setOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:bg-lime focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <motion.div
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-lime"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      <div className="shell relative z-10 flex items-center justify-between gap-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-[max(1rem,env(safe-area-inset-top))]">
        <Link
          href="/#home"
          className="group pointer-events-auto flex items-center bg-black text-paper ring-1 ring-paper/15"
          onClick={() => select("home")}
          aria-label={`${site.name}, back to top`}
        >
          <Monogram className="h-11 w-11 transition-transform duration-500 group-hover:-rotate-6" />
          <span className="label hidden pr-4 sm:inline">{site.name}</span>
        </Link>

        <nav className="pointer-events-auto hidden bg-black p-1 text-paper ring-1 ring-paper/15 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`label relative px-3.5 py-2.5 transition-colors ${
                  isActive ? "text-paper" : "text-paper/75 hover:text-paper"
                }`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => select(item.id)}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 bg-lime"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex ring-1 ring-paper/15">
          <a
            href={site.resumePath}
            download={site.resumeFileName}
            className="label hidden h-11 items-center gap-2 bg-black px-4 text-paper transition-colors hover:bg-lime hover:text-paper lg:flex"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="label flex h-11 items-center gap-3 bg-black px-4 text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
            <span className="relative block h-2.5 w-4" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-lime transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-lime transition-transform duration-300 ${
                  open ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="menu-panel pointer-events-auto fixed inset-0 flex flex-col overflow-y-auto bg-black pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 text-paper lg:hidden"
        >
          <nav className="shell flex flex-1 flex-col" aria-label="Mobile">
            {navItems.map((item, index) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-baseline gap-4 border-b border-paper/15 py-3 ${
                    isActive ? "text-paper" : ""
                  }`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => select(item.id)}
                >
                  <span className="label text-paper/60">{pad(index + 1)}</span>
                  <span className="display text-[clamp(2.6rem,11vw,4.5rem)]">{item.label}</span>
                </Link>
              );
            })}
            <div className="mt-auto grid gap-3 pt-8 sm:grid-cols-3">
              <a href={site.resumePath} download={site.resumeFileName} className="btn btn-light">
                Resume
                <DownloadIcon className="h-4 w-4" />
              </a>
              <a href={site.github.href} target="_blank" rel="noopener noreferrer" className="btn">
                GitHub
              </a>
              <a href={site.linkedin.href} target="_blank" rel="noopener noreferrer" className="btn">
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
