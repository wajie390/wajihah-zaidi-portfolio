import Link from "next/link";
import { navItems, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 border-t border-white/10 px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="display text-3xl">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-white/55">
            Computer Science undergraduate portfolio covering software, mobile
            development and AI/ML project work.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#skills"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            Skills
          </Link>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-white/45 sm:px-6">
          © 2026 {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
