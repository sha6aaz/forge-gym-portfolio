import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackToPortfolio() {
  return (
    <Link
      href="/"
      className="fixed bottom-4 right-4 z-50 inline-flex min-h-[44px] items-center gap-2 border border-[#26262B] bg-[#09090B]/95 px-4 py-2 text-xs font-medium tracking-wide text-[#F2F1EC] transition-colors hover:border-[#F2F1EC] hover:bg-[#18181C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F1EC]"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Back to portfolio</span>
    </Link>
  );
}
