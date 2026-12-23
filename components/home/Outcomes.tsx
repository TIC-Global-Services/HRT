"use client";

import React, { useEffect, useState } from "react";
import BlurText from "@/components/ui/BlurText";

export interface OutcomeItem {
  id: string;
  title: string;
  description: string;
}

export interface OutcomesProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: OutcomeItem[];
}

export const defaultOutcomes: OutcomeItem[] = [
  {
    id: "alignment",
    title: "Every employee sees how their work matters.",
    description:
      "Goals cascade from leadership to teams to individuals, so people know what to focus on and why.",
  },
  {
    id: "visibility",
    title: "You know where things stand, any week of the year.",
    description:
      "Goals, commitments and progress are visible to leaders and managers in one place.",
  },
  {
    id: "coaching",
    title: "Your managers coach, not just rate.",
    description:
      "Regular check-ins and prompts help them address performance early, while there is still time to act.",
  },
  {
    id: "ownership",
    title: "Your people own their growth.",
    description:
      "Employees track their own progress and development, instead of waiting for an annual review.",
  },
];

const AUTO_ADVANCE_MS = 10000;

export default function Outcomes({
  eyebrow = "WHAT CHANGES FOR YOU",
  title = "What your organization stands to gain",
  description = "See how a structured approach to performance management creates alignment, accountability and continuous growth across your organization",
  items = defaultOutcomes,
}: OutcomesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Move to the next item every 10s. A click changes activeIndex, which restarts the timer.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => setActiveIndex((activeIndex + 1) % items.length),
      AUTO_ADVANCE_MS,
    );
    return () => clearTimeout(timer);
  }, [activeIndex, paused, items.length]);

  return (
    <section
      id="the-outcomes"
      aria-label="Better Performance. Stronger Organizations."
      className="w-full bg-[#F7F6F3] py-16 sm:py-20 lg:py-24 px-[5%] overflow-hidden"
    >
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-base font-medium tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0" />
          <span>{eyebrow}</span>
        </p>

        <BlurText
          as="h2"
          text={title}
          delay={20}
          className="mt-3 text-[#254F5F] text-[30px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] leading-[1.12] font-sora"
        />

        <p className="mt-4 sm:mt-5 font-sans text-sm sm:text-base lg:text-lg text-[#62737A] leading-[1.45] max-w-xl">
          {description}
        </p>
      </div>

      {/* Numbered accordion: stacked on small screens, side by side on large */}
      <ol
        // Pause while someone is reading with a mouse or moving through with the keyboard
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
        onBlur={() => setPaused(false)}
        className="mt-10 sm:mt-14 flex flex-col gap-6 lg:flex-row lg:gap-6 xl:gap-8">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`group flex min-w-0 items-start border-t pt-5 sm:pt-6 transition-[flex-grow,border-color] duration-500 ease-out motion-reduce:transition-none ${
                isActive
                  ? "border-[#254F5F]/50 lg:grow-0"
                  : "border-[#DEDAD3] cursor-pointer hover:border-brand-orange lg:grow"
              }`}
            >
              <button
                type="button"
                aria-expanded={isActive}
                aria-label={`${idx + 1}. ${item.title}`}
                className={`shrink-0 w-14 sm:w-20 lg:w-auto lg:min-w-[0.7em] text-left font-sora font-medium leading-[0.8] tabular-nums text-[64px] sm:text-[88px] lg:text-[clamp(96px,11vw,176px)] transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange ${
                  isActive ? "text-[#142938]" : "text-[#D2CEC7] group-hover:text-brand-orange"
                }`}
              >
                {idx + 1}
              </button>

              <div
                className={`min-w-0 flex-1 lg:flex-none lg:overflow-hidden transition-[width,opacity] duration-500 ease-out motion-reduce:transition-none ${
                  isActive ? "lg:w-[20rem] xl:w-[25rem] 2xl:w-[28rem] lg:opacity-100" : "lg:w-0 lg:opacity-0"
                }`}
              >
                {/* Fixed width on large screens so text does not re-wrap while the column opens */}
                <div className="pl-3 sm:pl-5 lg:pl-6 lg:w-[20rem] xl:w-[25rem] 2xl:w-[28rem]">
                  <h3 className="font-sora text-lg sm:text-xl xl:text-2xl font-normal tracking-[-0.02em] leading-snug text-[#142938]">
                    {item.title}
                  </h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none lg:grid-rows-[1fr] lg:opacity-100 ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 sm:pt-4 font-sans text-sm sm:text-base leading-[1.5] text-[#62737A]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
