import Link from "next/link";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { navItems, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#eef0ec]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-serif text-xl text-ink">
            {site.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            Computer Science undergraduate portfolio covering software, mobile
            development and AI/ML project work.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Footer">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
            aria-label="Send email"
          >
            <MailIcon className="h-4 w-4" />
          </a>
          <a
            href={site.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          {site.github.href ? (
            <a
              href={site.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
              aria-label="GitHub profile"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : (
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-dashed border-line bg-surface text-muted"
              title={site.github.label}
              aria-label={site.github.label}
            >
              <GitHubIcon className="h-4 w-4" />
            </span>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-muted sm:px-6">
          © 2026 {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
