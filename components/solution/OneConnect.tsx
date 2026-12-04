"use client";

import React from "react";
import {
  Target,
  GitFork,
  ListChecks,
  CalendarCheck2,
  Bot,
  MessagesSquare,
  Brain,
  Puzzle,
  PieChart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import BlurText from "@/components/ui/BlurText";

export interface OneConnectCard {
  id: string | number;
  title: string;
  description: string;
  icon?: React.ElementType<{ className?: string }> | React.ReactNode;
}

export interface OneConnectProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  cards?: OneConnectCard[];
  className?: string;
}

export const defaultOneConnectCards: OneConnectCard[] = [
  {
    id: "okr-creation",
    title: "1. AI-assisted OKR creation",
    description: "Create company OKRs from strategic objectives, with AI support.",
    icon: Target,
  },
  {
    id: "cascade-goals",
    title: "2. Cascade goals",
    description: "Cascade OKRs from the CEO through managers to employee level.",
    icon: GitFork,
  },
  {
    id: "task-creation",
    title: "3. AI-assisted task creation",
    description: "Create tasks linked to OKRs, with AI support.",
    icon: ListChecks,
  },
  {
    id: "daily-task-tracking",
    title: "4. Daily task tracking",
    description: "Track task completion day to day, with AI nudges.",
    icon: CalendarCheck2,
  },
  {
    id: "checkins-summaries",
    title: "5. AI check-ins & summaries",
    description: "Facilitate check-ins with AI-generated performance summaries.",
    icon: Bot,
  },
  {
    id: "ai-coaching",
    title: "6. AI coaching for 1:1s",
    description: "Support manager–team member conversations with an AI coach.",
    icon: MessagesSquare,
  },
  {
    id: "behavioural-assessment",
    title: "7. Behavioural assessment",
    description:
      "Assess behavioural competencies to support structured performance discussions.",
    icon: Brain,
  },
  {
    id: "skill-gaps",
    title: "8. Skill gaps & interventions",
    description:
      "Identify skill gaps and recommend required interventions with AI support.",
    icon: Puzzle,
  },
  {
    id: "role-based-dashboards",
    title: "9. Role-based dashboards",
    description:
      "CEO/Managers: visibility into performance, including skip-level employees. HR: a 360° organizational view.",
    icon: PieChart,
  },
];

function OneConnectCardItem({ card }: { card: OneConnectCard }) {
  const renderIcon = () => {
    if (!card.icon) return null;
    if (React.isValidElement(card.icon)) {
      return card.icon;
    }
    const IconComponent = card.icon as React.ElementType<{ className?: string }>;
    return <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />;
  };

  return (
    <article className="group flex gap-6 justify-between rounded-[22px] sm:rounded-[22px] border border-[#ECEAE4] bg-white p-6 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF5ED] hover:border-brand-orange hover:shadow-md">
      {/* Top Icon Badge */}
      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] bg-[#F7F6F3] border border-[#ECE9E3] text-[#254F5F] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white group-hover:scale-105">
        {renderIcon()}
      </div>

      {/* Bottom Title & Description */}
      <div className="flex flex-col">
        <h3 className="font-sora font-medium text-lg sm:text-xl tracking-tight leading-[1.2] text-[#254F5F] transition-colors duration-300 group-hover:text-brand-orange">
          {card.title}
        </h3>
        <p className="font-sans text-sm sm:text-base text-[#62737A] leading-[1.3] mt-2 transition-colors duration-300 group-hover:text-[#142938]">
          {card.description}
        </p>
      </div>
    </article>
  );
}

export default function OneConnect({
  eyebrow = "Your Complete Performance Ecosystem",
  title = "From Organizational\nGoals to Everyday Impact.",
  description = "Claripa uses AI to connect organizational strategy with people, performance, and everyday work—translating business goals into clear priorities and actionable tasks, so every employee knows what to do, why it matters, and how their contribution drives organizational success.",
  cards = defaultOneConnectCards,
  className,
}: OneConnectProps) {
  return (
    <section
      id="one-connected-platform"
      aria-label="One Connected Platform"
      className={cn(
        "relative w-full bg-white py-20 sm:py-24 lg:py-28 overflow-hidden",
        className
      )}
    >
      <div className="px-[5%]">
        {/* Section Header (Centered, matching BuildFor layout) */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 font-geist-mono text-xs sm:text-sm font-semibold tracking-tight text-brand-orange uppercase mb-3 sm:mb-4">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0"
            />
            <span>{eyebrow}</span>
          </div>

          <h2 className="font-sora text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] text-[#254F5F] leading-[1.12] mb-4 sm:mb-5">
            <BlurText as="span" delay={20} text={title} />
          </h2>

          <BlurText
            as="p"
            delay={20}
            text={description}
            className="font-sora text-sm sm:text-base md:text-lg text-[#62737A] leading-[1.35] max-w-3xl text-center"
          />
        </div>

        {/* Static 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {cards.map((card) => (
            <OneConnectCardItem key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
