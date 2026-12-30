import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { gaDataProps } from "@/lib/analytics";

export default function NotFound() {
  return (
    <div className="max-w-container mx-auto min-h-[60vh] flex flex-col items-center justify-center text-center px-5 sm:px-8 py-24 space-y-5">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
        404 / Not Found
      </p>
      <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-brand-navy">
        Page not found
      </h1>
      <p className="text-base text-slate-600 max-w-md leading-relaxed">
        The page you requested does not exist or has moved. Return to the main portfolio.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          {...gaDataProps("nav_click", {
            item: "home",
            location: "not_found_page",
          })}
          className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-md bg-brand-navy text-white text-sm font-medium hover:bg-brand-royal transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
