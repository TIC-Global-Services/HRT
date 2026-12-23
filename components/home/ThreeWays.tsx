"use client";

import React from "react";
import Image from "next/image";
import BlurText from "@/components/ui/BlurText";
import { useMobileSlider } from "@/hooks/useMobileSlider";

export interface EngagementModelItem {
  id: string;
  title: string;
  subtitle: string;
  bestFor: string;
  whatYouGet: string;
  includes: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface ThreeWaysProps {
  eyebrow?: string;
  title?: string;
  models?: EngagementModelItem[];
}

export const defaultEngagementModels: EngagementModelItem[] = [
  {
    id: "claripa-guided",
    title: "Claripa Guided",
    subtitle: "Guided Implementation",
    bestFor:
      "Already have a performance process and need a platform to run it",
    includes: ["TECHNOLOGY", "GUIDANCE"],
    whatYouGet: "Platform set up to your process, plus training for managers and employees",
    imageSrc: "/home/three-ways/along-with-team-claripa.png",
    imageAlt: "Team collaborating around a table during guided implementation",
  },
  {
    id: "claripa-transform",
    title: "Claripa Transform",
    subtitle: "Consulting-Led",
    bestFor:
      "Need to build or redesign your performance system",
    includes: ["CONSULTING", "BLUEPRINT", "TECHNOLOGY"],
    whatYouGet: "Your performance framework designed with you, platform set up, training, and performance health checks",
    imageSrc: "/home/three-ways/real-world-impact-2.png",
    imageAlt: "Consultants and business leaders discussing performance strategy",
  },
  {
    id: "claripa-partner",
    title: "Claripa Partner",
    subtitle: "Managed Performance",
    bestFor:
      "Want a long-term partner to keep improving performance",
    includes: ["TECHNOLOGY", "ONGOING ADVISORY"],
    whatYouGet: "Everything in Transform, plus ongoing advisory for your leadership team",
    imageSrc: "/home/three-ways/what-drives-us.png",
    imageAlt: "Advisory leaders partnering on ongoing performance management",
  },
];

function EngagementModelCard({ model }: { model: EngagementModelItem }) {
  return (
    <article className="group flex flex-col shrink-0 md:shrink w-[86vw] max-w-[360px] md:max-w-none md:w-auto snap-center rounded-[22px] sm:rounded-[26px] bg-white border border-[#EAE8E3] p-5 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-brand-orange/70 hover:shadow-md">
      {/* Top Rounded Photography */}
      <div className="relative w-full aspect-[16/10] rounded-[14px] sm:rounded-[16px] overflow-hidden bg-[#ECE9E3] mb-5 sm:mb-6">
        <Image
          src={model.imageSrc}
          alt={model.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Title & Mode Row */}
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mb-4">
        <h3 className="font-sora text-lg sm:text-xl font-semibold tracking-[-0.02em] leading-snug text-[#142938]">
          {model.title}
        </h3>
        <span aria-hidden="true" className="text-[#142938] text-xs">
          •
        </span>
        <span className="font-sans text-xs sm:text-sm font-medium text-[#254F5F]">
          {model.subtitle}
        </span>
      </div>

      {/* BEST FOR Block */}
      <div className="mb-1">
        <p className="font-geist-mono text-sm font-medium tracking-tight text-brand-orange  mb-1.5">
          If you:
        </p>
        <p className="font-sans text-sm sm:text-base leading-[1.2] tracking-tight text-[#62737A]">
          {model.bestFor}
        </p>
      </div>

      {/* INCLUDES Pills */}
      {/* <div className="mt-auto">
        <p className="font-geist-mono text-sm font-semibold tracking-wider text-brand-orange mb-2.5">
          What you get:
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {model.includes.map((pill, idx) => (
            <React.Fragment key={`${pill}-${idx}`}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="font-geist-mono text-xs font-semibold text-brand-orange"
                >
                  +
                </span>
              )}
              <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#254F5F4D] text-[#254F5F] font-geist-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider">
                {pill}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div> */}

      <div className=" mt-auto">
         <p className="font-geist-mono text-sm font-semibold tracking-wider text-brand-orange mb-2.5">
          What you get:
        </p>
        <p className="font-sans text-sm sm:text-base leading-[1.2] tracking-tight text-[#62737A]">
          {model.whatYouGet}
        </p>
      </div>
    </article>
  );
}

export default function ThreeWays({
  eyebrow = "CHOOSE YOUR STARTING POINT",
  title = "Wherever you're today, there is a way to start",
  models = defaultEngagementModels,
}: ThreeWaysProps) {
  const { sliderRef, activeSlide, updateScrollState, scrollToSlide } =
    useMobileSlider(models.length);

  return (
    <section
      id="engagement-models"
      aria-label="Three ways to work with Claripa"
      className="w-full bg-[#F7F6F3] py-16 sm:py-20 lg:py-24 px-[5%] overflow-hidden"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center px-4 max-w-4xl mx-auto mb-10 sm:mb-14">
        <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-base font-semibold tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]" />
          {eyebrow}
        </p>

        <BlurText
          as="h2"
          text={title}
          delay={20}
          className="mt-3 text-[#254F5F] text-[28px] sm:text-4xl lg:text-[50px] font-normal tracking-[-0.035em] leading-[1.12] font-sora"
        />
      </div>

      {/* Mobile Slider / Tablet & Desktop Grid */}
      <div
        ref={sliderRef}
        onScroll={updateScrollState}
        className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory scrollbar-none pb-4 md:pb-0 -mx-[5%] px-[5%] md:mx-0 md:px-0 w-auto md:w-full"
      >
        {models.map((model) => (
          <EngagementModelCard key={model.id} model={model} />
        ))}
      </div>

      {/* Pagination Indicator Dots (Mobile Only) */}
      <div
        className="flex items-center justify-center gap-2.5 mt-3 md:hidden"
        aria-hidden="true"
      >
        {models.map((model, idx) => (
          <button
            key={model.id}
            type="button"
            onClick={() => scrollToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${activeSlide === idx
                ? "w-8 bg-brand-orange"
                : "w-6 bg-[#CBD3D7] hover:bg-zinc-400"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
