import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-7 text-muted">
        The page you requested is not available. Return to the portfolio to
        continue browsing.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-md bg-accent px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
      >
        Back to home
      </Link>
    </div>
  );
}
