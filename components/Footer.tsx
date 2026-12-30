import Link from "next/link";
import { LocalTime } from "@/components/LocalTime";
import { Monogram } from "@/components/ui";
import { navItems, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-black pb-[env(safe-area-inset-bottom)] text-paper">
      <div className="shell">
        <div className="grid gap-8 border-t border-paper/20 py-10 md:grid-cols-3">
          <div className="flex items-start gap-4">
            <Monogram className="h-11 w-11 shrink-0 ring-1 ring-paper/20" />
            <p className="max-w-xs text-sm leading-6 text-paper/65">
              Computer Science undergraduate portfolio covering software, mobile development and
              AI/ML project work.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-2" aria-label="Footer">
            {navItems.map((item) => (
              <Link key={item.id} href={item.href} className="label underline-link w-fit py-1 text-paper/80 hover:text-paper">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="label flex flex-col gap-2 md:items-end">
            <a href={site.github.href} target="_blank" rel="noopener noreferrer" className="underline-link py-1 hover:text-paper">GitHub</a>
            <a href={site.linkedin.href} target="_blank" rel="noopener noreferrer" className="underline-link py-1 hover:text-paper">LinkedIn</a>
            <a href={site.resumePath} download={site.resumeFileName} className="underline-link py-1 hover:text-paper">Resume</a>
            <Link href="/#home" className="underline-link py-1 text-paper">Back to top ↑</Link>
          </div>
        </div>
        <p className="display select-none whitespace-nowrap text-[24vw] leading-[0.8] text-charcoal 2xl:text-[23rem]" aria-hidden="true">
          Wajihah
        </p>
        <div className="label flex flex-wrap justify-between gap-3 border-t border-paper/15 py-5 text-paper/60">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>
            {site.locationShort} / <LocalTime />
          </p>
        </div>
      </div>
    </footer>
  );
}
