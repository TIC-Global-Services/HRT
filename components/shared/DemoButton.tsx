import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface DemoButtonProps {
  href?: string;
  children?: ReactNode;
  /** Size and layout only; colours and animation come from .demo-cta */
  className?: string;
}

export default function DemoButton({
  href = "/book-a-demo",
  children = "BOOK A DEMO",
  className = "px-7 sm:px-8 py-3.5 text-xs sm:text-sm",
}: DemoButtonProps) {
  return (
    <Link
      href={href}
      className={`demo-cta group inline-flex items-center justify-center gap-1.5 rounded-full font-geist-mono font-semibold uppercase tracking-tight text-white transition-[translate,scale,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-95 ${className}`}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
