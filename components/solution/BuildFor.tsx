"use client";

import BlurText from "@/components/ui/BlurText";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface BuildForCardItem {
  id: string;
  title: string;
  description?: string;
  eyebrow?: string;
  variant?: "default" | "highlight";
  image?: string;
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
      image: "/solutions-hub/connected.png",
      description:
        "Connect Claripa with your existing ecosystem to create seamless flow of people, data and work.",
    },
    {
      id: "limitless",
      title: "Limitless",
      image: "/solutions-hub/limitless.png",
      description:
        "Access goals, performance and work seamlessly wherever your work takes you.",
    },
    {
      id: "agile",
      title: "Agile",
      image: "/solutions-hub/agile.png",
      description:
        "Adapt workflows, frameworks, and configurations to fit the way your organization works.",
    },
    {
      id: "reliable",
      title: "Reliable",
      image: "/solutions-hub/reliable.png",
      description:
        "Your people and performance data deserve protection, privacy and dependable access.",
    },
    {
      id: "intuitive",
      title: "Intuitive",
      image: "/solutions-hub/intuitive.png",
      description:
        "Intuitive Experiences that make it easier for employees and managers to get things done.",
    },
    {
      id: "partner-led",
      title: "Partner – led",
      image: "/solutions-hub/partner-led.png",
      description:
        "We guide you from strategy to execution with dedicated consulting support.",
    },
    {
      id: "advantage-driven",
      title: "Advantage-driven",
      image: "/solutions-hub/advantage-driven.png",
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
  const hasImage = Boolean(card.image) && !isHighlight;

  return (
    <article
      className={cn(
        "group relative isolate flex flex-col overflow-hidden rounded-[22px] sm:rounded-[24px] min-h-[260px] sm:min-h-[280px] lg:min-h-[300px] transition-transform duration-500 ease-out hover:-translate-y-1 focus-within:-translate-y-1",
        isHighlight
          ? "justify-between border border-[#ECE9E3] bg-[#F5F3EE] p-6 sm:p-7"
        : "justify-end bg-white"
      )}
    >
      {hasImage && (
        <Image
          src={card.image!}
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0 group-focus-within:scale-[1.04] group-focus-within:opacity-0"
        />
      )}

      {hasImage && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102f3a]/85 via-[#102f3a]/15 to-transparent transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/10" />
        </>
      )}

      {card.eyebrow && (
        <div className="inline-flex items-center gap-2 font-geist-mono text-[11px] sm:text-xs font-semibold tracking-tight text-brand-orange uppercase">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0"
          />
          <span>{card.eyebrow}</span>
        </div>
      )}

      {hasImage ? (
        <div className="absolute inset-x-6 bottom-6 z-10 flex flex-col justify-end sm:inset-x-7 sm:bottom-7">
          <h3 className="font-sora text-[19px] sm:text-[21px] font-medium tracking-[-0.025em] leading-[1.2] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.3)] transition-[color,text-shadow] duration-500 ease-out group-hover:text-[#254F5F] group-hover:drop-shadow-none group-focus-within:text-[#254F5F] group-focus-within:drop-shadow-none">
            {card.title}
          </h3>
          {card.description && (
            <p className="mt-2 max-h-0 translate-y-2 overflow-hidden font-sans text-[13px] sm:text-sm leading-[1.45] text-[#62737A] opacity-0 transition-[max-height,opacity,transform] duration-500 ease-out group-hover:max-h-24 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {card.description}
            </p>
          )}
        </div>
      ) : (
        <div className="relative z-10 flex flex-col mt-auto pt-12">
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
      )}


    </article>
  );
}

export default function BuildFor() {
  const { eyebrow, headline, description, cards } = buildForContent;

  return (
    <section
      id="built-for"
      aria-label="Built for how your organisation works"
      className="relative w-full  py-20 sm:py-24 lg:py-28 overflow-hidden"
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
