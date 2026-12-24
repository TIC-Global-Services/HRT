"use client";

import BlurText from "@/components/ui/BlurText";
import CircularGallery, {
  type CircularGalleryItem,
} from "@/components/platform/CircularGallery";

export const buildForContent: {
  eyebrow: string;
  headline: string;
  description: string;
  cards: CircularGalleryItem[];
} = {
  eyebrow: "Why claripa",
  headline: "Built around how\n you already work",
  description:
    "Claripa connects people management, performance, and task workflows to help organisations align goals, track progress, understand performance, and make informed people decisions",
  cards: [
    {
      id: "fits-process",
      title: "Fits your process",
      image: "/solutions-hub/agile.png",
      description:
        "Your framework, rating scales and review cycles, not ours.",
    },
    {
      id: "easy",
      title: "Easy for everyone",
      image: "/solutions-hub/connected.png",
      description:
        "Managers and employees can use it with little or no training.",
    },
    {
      id: "anywhere",
      title: "Works where you work",
      image: "/solutions-hub/reliable.png",
      description:
        "Your teams can see goals and progress from anywhere.",
    },
    {
      id: "systems",
      title: "Connects to your systems",
      image: "/solutions-hub/partner-led.png",
      description:
        "Works alongside your HRIS, payroll and learning tools.",
    },
    {
      id: "consultants",
      title: "Backed by consultants",
      image: "/solutions-hub/limitless.png",
      description:
        "Our team supports you from design to go-live and beyond.",
    },
    {
      id: "grows",
      title: "Grows with you",
      image: "/solutions-hub/advantage-driven.png",
      description:
        "Start with one team or one cycle and expand as you see results.",
    },
  ],
};

export default function BuildFor() {
  const { eyebrow, headline, description, cards } = buildForContent;

  return (
    <section
      id="built-for"
      aria-label="Built for how your organisation works"
      className="relative w-full overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="mb-10 flex flex-col items-center px-[5%] text-center sm:mb-12">
        <div className="inline-flex items-center gap-2 font-geist-mono text-xs sm:text-sm font-medium tracking-tight text-brand-orange uppercase mb-2 sm:mb-3">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0"
          />
          <span>{eyebrow}</span>
        </div>

        <h2 className="font-sora text-[26px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.035em] text-[#254F5F] leading-[1.12] mb-3">
          <BlurText as="span" delay={20} text={headline} />
        </h2>

        <BlurText
          as="p"
          delay={20}
          text={description}
          className="font-sora text-[13px] sm:text-base text-[#62737A] leading-[1.35] max-w-3xl text-center"
        />
      </div>

      <CircularGallery items={cards} />
    </section>
  );
}
