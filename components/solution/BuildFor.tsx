"use client";

import BlurText from "@/components/ui/BlurText";
import { cn } from "@/lib/utils";

export interface BuildForCardItem {
  id: string;
  title: string;
  description?: string;
  eyebrow?: string;
  variant?: "default" | "highlight";
}

export const buildForContent: {
  eyebrow: string;
  headline: string;
  description: string;
  cards: BuildForCardItem[];
} = {
  eyebrow: "SOLUTIONS",
  headline: "Built for How Your\nOrganisation Works",
  description:
    "Claripa connects people management, performance, and task workflows to help organisations align goals, track progress, understand performance, and make informed people decisions",
  cards: [
    {
      id: "connected",
      title: "Connected",
      description:
        "Connect Claripa with your existing ecosystem to create seamless flow of people, data and work.",
    },
    {
      id: "limitless",
      title: "Limitless",
      description:
        "Access goals, performance and work seamlessly wherever your work takes you.",
    },
    {
      id: "agile",
      title: "Agile",
      description:
        "Adapt workflows, frameworks, and configurations to fit the way your organization works.",
    },
    {
      id: "reliable",
      title: "Reliable",
      description:
        "Your people and performance data deserve protection, privacy and dependable access.",
    },
    {
      id: "intuitive",
      title: "Intuitive",
      description:
        "Intuitive Experiences that make it easier for employees and managers to get things done.",
    },
    {
      id: "partner-led",
      title: "Partner – led",
      description:
        "We guide you from strategy to execution with dedicated consulting support.",
    },
    {
      id: "advantage-driven",
      title: "Advantage-driven",
      description:
        "More impact, less cost. Claripa drives measurable value that grows with your business.",
    },
    {
      id: "one-platform",
      eyebrow: "ONE PLATFORM",
      title: "Performance\nthat fits how you already\nwork.",
      variant: "highlight",
    },
  ],
};

function BuildForCard({ card }: { card: BuildForCardItem }) {
  const isHighlight = card.variant === "highlight";

  return (
    <article
      className={cn(
        "flex flex-col rounded-[22px] sm:rounded-[24px] border p-6 sm:p-7 min-h-[230px] sm:min-h-[250px] lg:min-h-[264px] transition-colors duration-300",
        isHighlight
          ? "justify-between bg-[#F5F3EE] border-[#ECE9E3] hover:border-brand-orange/60"
          : "justify-end bg-white border-[#ECEAE4] hover:border-brand-orange"
      )}
    >
      {card.eyebrow && (
        <div className="inline-flex items-center gap-2 font-geist-mono text-[11px] sm:text-xs font-semibold tracking-tight text-brand-orange uppercase">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0"
          />
          <span>{card.eyebrow}</span>
        </div>
      )}

      <div className="flex flex-col mt-auto pt-12">
        <h3
          className={cn(
            "font-sora font-medium tracking-[-0.025em] leading-[1.2] text-[#254F5F]",
            isHighlight
              ? "text-[20px] sm:text-[22px] whitespace-pre-line"
              : "text-[19px] sm:text-[21px]"
          )}
        >
          {card.title}
        </h3>

        {card.description && (
          <p className="font-sans text-[13px] sm:text-sm text-[#62737A] leading-[1.45] mt-2">
            {card.description}
          </p>
        )}
      </div>
    </article>
  );
}

export default function BuildFor() {
  const { eyebrow, headline, description, cards } = buildForContent;

  return (
    <section
      id="built-for"
      aria-label="Built for how your organisation works"
      className="relative w-full bg-white py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="px-[5%]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 font-geist-mono text-sm sm:text-base font-medium tracking-tight text-brand-orange uppercase mb-3 sm:mb-4">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0"
            />
            <span>{eyebrow}</span>
          </div>

          <h2 className="font-sora text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] text-[#254F5F] leading-[1.12] mb-4 sm:mb-5">
            <BlurText as="span" delay={20} text={headline} />
          </h2>

          <BlurText
            as="p"
            delay={20}
            text={description}
            className="font-sora text-sm sm:text-base md:text-lg text-[#62737A] leading-[1.35] max-w-4xl text-center"
          />
        </div>

        {/* 4-Column x 2-Row Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {cards.map((card) => (
            <BuildForCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
