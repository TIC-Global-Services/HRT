"use client";

import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

export const TEAL = "#2F6478";

const people = {
  Vikram: { name: "Vikram Sethi", role: "CEO", initials: "VS", color: "#3C8534" },
  Reena: { name: "Reena Thomas", role: "Manager", initials: "RT", color: "#2F6478" },
  Rohan: { name: "Rohan Mehta", role: "Manager", initials: "RM", color: "#8A5A2B" },
  Maya: { name: "Maya Menon", role: "Product specialist", initials: "MM", color: "#142938" },
  Kabir: { name: "Kabir Joshi", role: "Product specialist", initials: "KJ", color: "#B4441F" },
  Leela: { name: "Leela Das", role: "Product specialist", initials: "LD", color: "#5B6F78" },
  Tara: { name: "Tara Bose", role: "Account lead", initials: "TB", color: "#7A4B8C" },
  Farah: { name: "Farah Khan", role: "HR Manager", initials: "FK", color: "#62737A" },
} as const;

export type PersonId = keyof typeof people;
export const person = (id: PersonId) => people[id];

export function Avatar({ id, className }: { id: PersonId; className?: string }) {
  const p = people[id];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-medium text-white",
        className,
      )}
      style={{ background: p.color }}
    >
      {p.initials}
    </span>
  );
}

/** One screen of the product: a page, with an optional side panel next to it. */
export function Scene({ children }: { children: ReactNode }) {
  return <div className="flex h-full min-h-0 flex-col gap-2 @2xl:flex-row @2xl:gap-3">{children}</div>;
}

export function Page({
  title,
  note,
  action,
  children,
}: {
  title: string;
  note: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 @2xl:gap-3 @2xl:rounded-2xl @2xl:bg-white @2xl:p-4">
      {/* The step text already names the page on small screens. */}
      <div className="hidden items-center justify-between gap-4 border-b border-[#E9EDEF] pb-3 @2xl:flex">
        <div>
          <h3 className="text-lg leading-tight tracking-[-0.01em]">{title}</h3>
          <p className="mt-1 text-xs text-[#62737A]">{note}</p>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      data-card=""
      className={cn(
        "min-w-0 rounded-xl border border-transparent bg-white p-3 @2xl:border-[#E1E6E8] @2xl:p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PanelTitle({
  icon: Icon,
  children,
  aside,
}: {
  icon?: LucideIcon;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h4 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.02em] @2xl:text-xs">
        {Icon && <Icon aria-hidden="true" className="size-4 text-[#4A5B63]" />}
        {children}
      </h4>
      {aside}
    </div>
  );
}

/** Ask Claripa side panel. */
export function AskPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Panel
      className={cn(
        "flex flex-col gap-2 @2xl:w-[31%] @2xl:shrink-0 @2xl:gap-3 @2xl:rounded-2xl @2xl:border-transparent",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-xs font-medium @2xl:text-sm">
        <Image src="/ask-claripa-icon.svg" alt="" width={20} height={20} className="size-5" />
        Ask Claripa
      </div>
      {children}
    </Panel>
  );
}

export function Bubble({ from, children }: { from: "ai" | "me"; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-xl px-3 py-2 text-[11px] leading-[1.45] @2xl:text-xs",
        from === "ai" ? "mr-3 bg-[#E6EFE1]" : "ml-6 self-end bg-[#F4E8FD]",
      )}
    >
      {children}
    </div>
  );
}

export function Pill({
  active,
  className,
  ...props
}: { active?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "cursor-pointer rounded-full border px-3 py-1.5 text-left text-[11px] font-medium transition-colors @2xl:text-xs",
        active
          ? "border-[#254F5F] bg-[#254F5F] text-white"
          : "border-[#C9D6DB] bg-white text-[#254F5F] hover:border-[#254F5F]",
        className,
      )}
      {...props}
    />
  );
}

export function ActionButton({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#254F5F] px-4 py-2 text-[11px] font-medium text-white transition-colors hover:bg-[#174453] disabled:cursor-default disabled:bg-[#3C8534] @2xl:text-xs",
        className,
      )}
      {...props}
    />
  );
}

export function Status({ late, children }: { late?: boolean; children?: ReactNode }) {
  return (
    <span
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium text-white transition-colors duration-500",
        late ? "bg-[#CA351A]" : "bg-[#3C8534]",
      )}
    >
      {children ?? (late ? "Delayed" : "On Schedule")}
    </span>
  );
}

export function Bar({ value, late, thick }: { value: number; late?: boolean; thick?: boolean }) {
  return (
    <span
      className={cn(
        "block w-full overflow-hidden bg-[#E9EDEF]",
        thick ? "h-2.5 rounded-[3px] @2xl:h-3.5" : "h-1.5 rounded-full",
      )}
    >
      <span
        className="block h-full origin-left rounded-[inherit] transition-transform duration-700 ease-out"
        style={{ background: late ? "#CA351A" : TEAL, transform: `scaleX(${value / 100})` }}
      />
    </span>
  );
}

export function Ring({ value, className }: { value: number; className?: string }) {
  return (
    <div role="img" aria-label={`${value} percent`} className={cn("relative size-28 shrink-0", className)}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#E9EDEF" strokeWidth="5" />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={TEAL}
          strokeWidth="5"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${value} 100`}
          className="transition-[stroke-dasharray] duration-700 ease-out"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xl font-medium text-[#254F5F]">
        {value}%
      </span>
    </div>
  );
}

/** Types `text` out whenever `run` changes to a new non-zero value. */
export function useTypewriter(text: string, run: number, speed = 22) {
  const [state, setState] = useState({ run: 0, count: 0 });

  useEffect(() => {
    if (!run) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let count = instant ? text.length : 0;
    const timer = window.setInterval(() => {
      count = Math.min(text.length, count + 1);
      setState({ run, count });
      if (count >= text.length) window.clearInterval(timer);
    }, speed);
    return () => window.clearInterval(timer);
  }, [text, run, speed]);

  const count = state.run === run ? state.count : 0;
  return { typed: text.slice(0, count), finished: run > 0 && count >= text.length };
}
