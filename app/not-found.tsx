import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[80svh] flex-col items-start justify-center py-32">
      <p className="label bg-lime px-2 py-1 text-paper">404</p>
      <h1 className="display mt-6 text-[clamp(4rem,14vw,12rem)]">Not found</h1>
      <p className="mt-6 max-w-md text-lg leading-8 text-muted">
        The page you requested is not available. Return to the portfolio to continue browsing.
      </p>
      <Link href="/" className="btn btn-solid mt-8">
        Back to home
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
