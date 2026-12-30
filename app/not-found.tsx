import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-32 sm:px-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mid">
        404
      </p>
      <h1 className="display mt-4 text-5xl tracking-tight text-ink sm:text-7xl">
        Page not found
      </h1>
      <p className="mt-5 text-base leading-7 text-muted">
        The page you requested is not available. Return to the portfolio to
        continue browsing.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-black px-5 py-3 text-sm text-white"
      >
        Back to home
      </Link>
    </div>
  );
}
