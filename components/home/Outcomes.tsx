"use client";

import React, { useRef, useState } from "react";
import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import BlurText from "@/components/ui/BlurText";

export interface OutcomeListItem {
  id: string;
  title: string;
  description: string;
}

export interface OutcomeCardSlide {
  id: string;
  items: OutcomeListItem[];
}

export interface OutcomesProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  cards?: OutcomeCardSlide[];
}

export const defaultOutcomeCards: OutcomeCardSlide[] = [
  {
    id: "outcome-card-1",
    items: [
      {
        id: "alignment",
        title: "Clear Alignment Between Business Goals & Individual Contribution",
        description:
          "Employees understand how their goals connect to organizational priorities, creating clarity on what matters and why.",
      },
      {
        id: "focus",
        title: "Better Focus on Priorities",
        description:
          "Teams spend more time on meaningful priorities, with greater visibility into goals, commitments and progress.",
      },
      {
        id: "managers",
        title: "More Effective Managers",
        description:
          "Managers move beyond reviewing performance at the end of the year to actively guiding, coaching and addressing performance throughout the year.",
      },
      {
        id: "ownership",
        title: "Greater Employee Ownership & Accountability",
        description:
          "Employees take ownership of their goals, progress, contributions and development instead of treating performance management as an HR exercise.",
      },
    ],
  },
  {
    id: "outcome-card-2",
    items: [
      {
        id: "visibility-gaps",
        title: "Visibility Into Performance & Emerging Gaps",
        description:
          "Leaders gain a clearer view of progress, areas requiring attention, performance gaps and potential roadblocks before they become bigger problems.",
      },
      {
        id: "continuous-feedback",
        title: "Continuous Feedback Instead of Year-End Surprises",
        description:
          "Meaningful conversations, timely feedback and regular check-ins create opportunities to course-correct and improve performance throughout the year.",
      },
      {
        id: "talent-decisions",
        title: "More Informed Talent & Development Decisions",
        description:
          "Performance insights help identify strengths, development needs, potential and areas where focused support can make a difference.",
      },
      {
        id: "progress-culture",
        title: "A Culture Focused on Progress & Results",
        description:
          "Performance becomes an ongoing conversation about contribution, improvement and outcomes — creating a culture where people and business priorities move forward together.",
      },
    ],
  },
];

export default function Outcomes({
  eyebrow = "THE OUTCOMES",
  title = "Better Performance.\nStronger Organizations.",
  description = "See how a structured approach to performance management creates alignment, accountability and continuous growth across your organization",
  cards = defaultOutcomeCards,
}: OutcomesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIndex = Math.min(Math.max(activeIndex, 0), Math.max(cards.length - 1, 0));
  const totalLabel = String(cards.length).padStart(2, "0");
  const currentLabel = String(safeIndex + 1).padStart(2, "0");

  // Advance when the active bar finishes filling (3s, see --animate-outcome-progress in globals.css), looping back to the first card
  const handleFillEnd = () => {
    setActiveIndex((safeIndex + 1) % cards.length);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;

    if (Math.abs(diff) < 40) return;
    if (diff > 0 && safeIndex < cards.length - 1) {
      setActiveIndex(safeIndex + 1);
    } else if (diff < 0 && safeIndex > 0) {
      setActiveIndex(safeIndex - 1);
    }
  };

  return (
    <section
      id="the-outcomes"
      aria-label="Better Performance. Stronger Organizations."
      className="w-full bg-[#F7F6F3] py-16 sm:py-20 lg:py-24 px-[5%] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
        {/* Left Column: Eyebrow, Title & Description */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-base font-medium  tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0" />
            <span>{eyebrow}</span>
          </p>

          <BlurText
            as="h2"
            text={title}
            delay={20}
            className="mt-3 text-[#254F5F] text-[30px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] leading-[1.12] font-sora"
          />

          <p className="mt-4 sm:mt-5 font-sans text-sm sm:text-base lg:text-lg text-[#62737A] leading-[1.45] max-w-md">
            {description}
          </p>
        </div>

        {/* Right Column: Whole-Card Slider + Indicator Bars */}
        <div
          className="lg:col-span-7 w-full"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            className="overflow-hidden -mx-2 px-1 py-1"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait" initial={false}>
              {cards[safeIndex] && (
                <motion.div
                  key={cards[safeIndex].id}
                  initial={{ opacity: 0, filter: "blur(12px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(12px)" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-full px-2"
                >
                  <article className="rounded-[24px] sm:rounded-[30px] bg-white border border-[#EAE8E3] p-6 sm:p-9 lg:p-11 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                    <ul className="space-y-6 sm:space-y-7">
                      {cards[safeIndex].items.map((item) => (
                        <li key={item.id} className="flex items-start gap-3.5 sm:gap-4">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 w-6 h-6 rounded-full bg-[#FFF0E5] text-brand-orange flex items-center justify-center shrink-0"
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </span>

                          <div className="min-w-0">
                            <h3 className="font-sora text-sm sm:text-base font-medium tracking-[-0.015em] leading-snug text-[#142938]">
                              {item.title}
                            </h3>
                            <p className="mt-1 font-sans text-sm sm:text-base leading-[1.45] text-[#62737A]">
                              {item.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Pagination Bars & Slide Counter (01 / 02) */}
          {cards.length > 1 && (
            <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-1">
              <div aria-hidden="true" />

              <div
                className="flex items-center justify-center gap-2.5"
                role="tablist"
                aria-label="Outcomes card slides"
              >
                {cards.map((card, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show outcomes slide ${idx + 1} of ${cards.length}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative h-1 w-12 sm:w-14 overflow-hidden rounded-full cursor-pointer transition-colors duration-300 ${
                        isActive ? "bg-[#B8C0C4]" : "bg-[#B8C0C4] hover:bg-[#94A0A6]"
                      }`}
                    >
                      {isActive && (
                        <span
                          key={safeIndex}
                          aria-hidden="true"
                          onAnimationEnd={handleFillEnd}
                          style={{ animationPlayState: paused ? "paused" : "running" }}
                          className="absolute inset-0 origin-left rounded-full bg-brand-orange animate-outcome-progress"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="justify-self-end font-geist-mono text-xs text-[#62737A] tracking-wider tabular-nums">
                {currentLabel} / {totalLabel}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
