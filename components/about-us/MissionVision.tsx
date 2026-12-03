"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Handshake, ShieldCheck, Target, TrendingUp } from "lucide-react";
import BlurText from "@/components/ui/BlurText";
import ScrollTimeline, { type ScrollTimelineItem } from "@/components/ui/ScrollTimeline";

export type ValueIconKey = "practicality" | "integrity" | "partnership" | "progress";

export interface ValueCardItem {
  id: string;
  title: string;
  iconKey?: ValueIconKey;
  description?: ReactNode;
  bullets?: string[];
}

export interface MissionVisionProps {
  eyebrow?: string;
  title?: string;
  overviewLabel?: string;
  overviewText?: string;
  imageSrc?: string;
  missionKicker?: string;
  missionText?: string;
  visionKicker?: string;
  visionText?: string;
  valuesEyebrow?: string;
  valuesTitle?: string;
  values?: ValueCardItem[];
}

const VALUE_ICON_MAP: Record<ValueIconKey, React.ElementType> = {
  practicality: Target,
  integrity: ShieldCheck,
  partnership: Handshake,
  progress: TrendingUp,
};

function VisionCornerFlutes({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute bottom-0 right-0 z-0 overflow-hidden ${className}`}
      style={{
        maskImage:
          "radial-gradient(ellipse 88% 82% at 100% 100%, black 32%, rgba(0,0,0,0.78) 56%, rgba(0,0,0,0.22) 78%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 88% 82% at 100% 100%, black 32%, rgba(0,0,0,0.78) 56%, rgba(0,0,0,0.22) 78%, transparent 100%)",
      }}
    >
      {/* Saturated corner color glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 86% at 96% 96%, #FF4D00 0%, #FF6B1A 30%, #FF9E62 56%, rgba(255,204,170,0.45) 76%, transparent 100%)",
        }}
      />
      {/* 24px vertical fluted glass refraction ribs */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.16) 28%, rgba(255,255,255,0) 58%, rgba(230,70,0,0.22) 92%, rgba(255,255,255,0.5) 100%)",
          backgroundSize: "24px 100%",
        }}
      />
    </div>
  );
}

const defaultValues: ValueCardItem[] = [
  {
    id: "01",
    title: "Practicality",
    iconKey: "practicality",
    description:
      "We offer actionable advice that supports real business decisions and fits everyday operating environments.",
  },
  {
    id: "02",
    title: "Integrity",
    iconKey: "integrity",
    description:
      "We believe in honest guidance, transparent communication and respect for every stakeholder.",
  },
  {
    id: "03",
    title: "Partnership",
    iconKey: "partnership",
    description:
      "We work closely with leaders and teams, building strong relationships and achieving shared goals.",
  },
  {
    id: "04",
    title: "Progress",
    iconKey: "progress",
    description:
      "We drive continuous improvement, helping organizations strengthen capabilities and create lasting impact.",
  },
];

export default function MissionVision({
  eyebrow = "WHAT DRIVES US",
  title = "The Next Evolution of HR is\nintelligence.",
  overviewLabel = "Overview",
  overviewText = "Claripa is an AI-powered workforce intelligence platform that transforms people data into meaningful insights, helping organisations understand performance, strengthen alignment, and make informed people decisions.",
  imageSrc = "/next-evolution.png",
  missionKicker = "OUR MISSION",
  missionText = "Our mission is to bridge the gap between performance priorities and meaningful action, helping organizations build a culture of continuous improvement, accountability and measurable growth.",
  visionKicker = "OUR VISION",
  visionText = "At HRT Consulting, our vision is to shape high-performing workplaces through strategic HR thinking, innovative solutions and technology that empower people and drive sustainable business growth.",
  valuesEyebrow = "WHAT GUIDES US",
  valuesTitle = "Values that shape our\nwork",
  values = defaultValues,
}: MissionVisionProps) {
  // Map values to mobile timeline items
  const valuesTimelineItems: ScrollTimelineItem[] = values.map((v) => ({
    id: v.id,
    badge: v.id,
    title: v.title,
    description: (
      <>
        {v.description}
        {v.bullets && v.bullets.length > 0 && (
          <ul className="text-xs sm:text-sm text-[#62737A] font-sora leading-relaxed list-disc list-inside mt-2 space-y-1">
            {v.bullets.map((b, bi) => (
              <li key={bi} className="leading-relaxed tracking-tight">
                {b}
              </li>
            ))}
          </ul>
        )}
      </>
    ),
  }));

  return (
    <section
      id="mission-vision"
      aria-label="What Drives Us"
      className="py-14 sm:py-18 lg:py-24 px-4 sm:px-6 lg:px-[5%]"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center px-4 max-w-4xl mx-auto mb-10 sm:mb-14 lg:mb-16">
        <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-sm font-semibold tracking-tight uppercase mb-3">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]"
          />
          {eyebrow}
        </p>
        <BlurText
          as="h2"
          delay={20}
          text={title}
          className="text-[#002E40] font-sora text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] leading-[1.12] lg:whitespace-pre-line"
        />

        {/* Mobile Overview Subtitle placed right below heading matching design */}
        <p className="block lg:hidden text-[#5A6D75] font-sora text-sm sm:text-base leading-relaxed text-center max-w-md md:max-w-3xl  mx-auto mt-4">
          {overviewText}
        </p>
      </div>

      {/* Mobile Stacked View: Matches user mockup image 100% & ScrollTimeline for 4 values */}
      <div className="block lg:hidden max-w-md md:max-w-2xl mx-auto space-y-5 sm:space-y-6">
        {/* Top Chip Image with softly rounded corners */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-[28px] overflow-hidden bg-slate-100 shadow-2xs">
          <Image
            src={imageSrc}
            alt="The Next Evolution of HR is intelligence"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* Mission Card (Dark Petrol) */}
        <article className="rounded-[24px] bg-[#1D4756] py-9 px-6 sm:px-8 text-white shadow-xs">
          <span className="font-geist-mono text-xs text-[#8CA2AC] tracking-[0.1em] uppercase mb-3 block font-medium">
            {missionKicker}
          </span>
          <p className="font-sora text-[15px] sm:text-base text-white/95 leading-[1.45] font-normal">
            {missionText}
          </p>
        </article>

        {/* Vision Card (Warm White with fluted orange corner accent) */}
        <article className="relative overflow-hidden rounded-[24px] bg-[#FDFCFB] border border-[#EAE8E3] py-9 px-6 sm:px-8 shadow-xs">
          <div className="relative z-10">
            <span className="font-geist-mono text-xs text-[#526973] tracking-[0.1em] uppercase mb-3 block font-medium">
              {visionKicker}
            </span>
            <p className="font-sora text-[15px] sm:text-base text-[#142938] leading-[1.45] font-normal">
              {visionText}
            </p>
          </div>
          <VisionCornerFlutes className="w-[58%] h-[68%]" />
        </article>

        {/* 4 Values Cards rendered via ScrollTimeline */}
        <div className="pt-4 sm:pt-6">
          <ScrollTimeline items={valuesTimelineItems} />
        </div>
      </div>

      {/* Desktop View: Asymmetric 2-Column Layout matching Figma geometry (untouched) */}
      <div className="hidden lg:grid grid-cols-[250px_1fr] xl:grid-cols-[350px_1fr] gap-8 lg:gap-12 items-start">
        {/* Left Column: Overview Callout */}
        <div className="lg:sticky lg:top-28">
          <span className="text-[#E56A1E] font-geist-mono text-xs sm:text-[13px] font-semibold tracking-wider uppercase lg:mb-2.5 hidden lg:block">
            {overviewLabel}
          </span>
          <BlurText
            as="p"
            delay={20}
            text={overviewText}
            className="text-[#001F1F] font-sora text-sm sm:text-xl leading-[1.3] max-w-xs m-0 lg:text-left text-center"
          />
        </div>

        {/* Right Column: Stacked Visuals (Wide Photography -> Mission/Vision -> 4 Values) */}
        <div className="space-y-6 sm:space-y-7 w-full">
          {/* Top Wide Hands Image */}
          <div className="relative w-full aspect-[16/8] sm:aspect-[16/7] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-slate-100 shadow-2xs">
            <Image
              src={imageSrc}
              alt="The Next Evolution of HR is intelligence"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 950px"
            />
          </div>

          {/* Mission (Dark Petrol) & Vision (Warm White with fluted corner glow) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Mission Card */}
            <article className="rounded-[24px] sm:rounded-[26px] bg-[#1D4756] p-8 sm:p-10 lg:p-12 text-white shadow-xs flex flex-col justify-center min-h-[290px] sm:min-h-[320px] lg:min-h-[340px]">
              <div className="max-w-[430px]">
                <span className="font-geist-mono text-[11px] sm:text-xs font-medium text-[#8CA2AC] tracking-[0.1em] uppercase mb-3.5 block">
                  {missionKicker}
                </span>
                <BlurText
                  as="p"
                  delay={20}
                  text={missionText}
                  className="font-sora text-[15px] sm:text-[17px] lg:text-[17.5px] text-white/95 tracking-[-0.01em] leading-[1.45] font-normal"
                />
              </div>
            </article>

            {/* Vision Card */}
            <article className="rounded-[24px] sm:rounded-[26px] bg-[#FDFCFB] border border-[#EAE8E3] p-8 sm:p-10 lg:p-12 relative overflow-hidden shadow-xs flex flex-col justify-center min-h-[290px] sm:min-h-[320px] lg:min-h-[340px]">
              <div className="relative z-10 max-w-[430px]">
                <span className="font-geist-mono text-[11px] sm:text-xs font-medium text-[#526973] tracking-[0.1em] uppercase mb-3.5 block">
                  {visionKicker}
                </span>
                <BlurText
                  as="p"
                  delay={20}
                  text={visionText}
                  className="font-sora text-[15px] sm:text-[17px] lg:text-[17.5px] text-[#142938] font-normal leading-[1.45] tracking-[-0.01em] m-0"
                />
              </div>

              {/* Bottom-Right Vertical Fluted Orange Gradient Accent */}
              <VisionCornerFlutes className="w-[62%] h-[72%]" />
            </article>
          </div>

          {/* Values Container Card (WHAT GUIDES US + 2x2 Values Grid) */}
          <div className="rounded-[24px] sm:rounded-[28px] bg-white border border-[#EAE8E3] p-6 sm:p-8 lg:p-6 shadow-xs">
            <div className="mb-6 sm:mb-8">
              <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-sm sm:text-base font-medium tracking-normal uppercase">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]"
                />
                <span>{valuesEyebrow}</span>
              </p>

              <BlurText
                as="h3"
                delay={20}
                text={valuesTitle}
                className="mt-2.5 text-[#254F5F] font-sora text-2xl sm:text-3xl lg:text-[50px] font-normal tracking-[-0.03em] leading-[1.1] whitespace-pre-line"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {values.map((v, idx) => {
                const fallbackKeys: ValueIconKey[] = [
                  "practicality",
                  "integrity",
                  "partnership",
                  "progress",
                ];
                const Icon =
                  VALUE_ICON_MAP[
                    v.iconKey ?? fallbackKeys[idx % fallbackKeys.length]
                  ];

                return (
                  <article
                    key={v.id}
                    className="rounded-[18px] sm:rounded-[20px] bg-[#F7F6F3] border border-[#ECEAE4] p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:border-brand-orange/60 hover:bg-[#FFF9F4]"
                  >
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FFF3EA] border border-[#FFE3CE] text-brand-orange flex items-center justify-center mb-6 sm:mb-7"
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>

                    <div>
                      <h4 className="font-sora text-[16px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#142938] mb-1.5">
                        {v.title}
                      </h4>
                      {v.description && (
                        <p className="font-sans text-sm sm:text-base leading-[1.2] text-[#62737A]">
                          {v.description}
                        </p>
                      )}
                      {v.bullets && v.bullets.length > 0 && (
                        <ul className="mt-2 text-xs sm:text-sm text-[#62737A] font-sans leading-[1.4] list-disc list-inside space-y-1">
                          {v.bullets.map((b, bi) => (
                            <li key={bi}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
