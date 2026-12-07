import { useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

// Warren's live application portal (Blink).
export const APPLY_URL =
  "https://www.blink.mortgage/app/signup/p/crecapitalandequitycorp/warrenfactor";

// Admin and sign-in screens stay clean — no marketing strip there.
const HIDE_ON = ["/lender-portal", "/auth"];

export function ApplyTopLine() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (HIDE_ON.some((p) => path.startsWith(p))) return null;

  return (
    <div className="bg-charcoal text-gold">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2 text-center">
        <a
          href={APPLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-opacity hover:opacity-75 sm:text-xs"
        >
          <span>Apply for a mortgage now</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
