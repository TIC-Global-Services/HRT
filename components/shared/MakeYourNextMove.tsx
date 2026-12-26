"use client";

import DemoButton from "@/components/shared/DemoButton";
import React from "react";
import BlurText from "@/components/ui/BlurText";

export interface MakeYourNextMoveProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
  showStandaloneBackground?: boolean;
}

export const MakeYourNextMove: React.FC<MakeYourNextMoveProps> = ({
  eyebrow = "SEE CLARIPA IN ACTION",
  title = "See what your next review\n cycle could look like",
  subtitle = "We’ll show you Claripa set up around goals like yours, and suggest where to start.",
  buttonText = "BOOK A DEMO",
  buttonHref = "/book-a-demo",
  className = "",
  showStandaloneBackground = false,
}) => {
  return (
    <section
      className={`relative w-full text-center px-4 sm:px-6 lg:px-8 ${
        showStandaloneBackground ? "py-20 sm:py-28 overflow-hidden bg-white" : "pt-16 sm:pt-20 lg:pt-24 pb-20"
      } ${className}`}
    >
      {/* Optional Standalone Background */}
      {showStandaloneBackground && (
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
          {/* Subtle warm center radial glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.22),rgba(249,115,22,0.12),transparent_70%)] blur-2xl" />
        </div>
      )}

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Eyebrow Pill Tag */}
        <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-3">
          <span
            aria-hidden="true"
            className="relative inline-flex items-center justify-center w-2 h-2 shrink-0"
          >
            <span className="absolute -inset-2 rounded-full bg-brand-orange/5 blur-[6px] pointer-events-none" />
            <span className="relative w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_10px_2px_rgba(248,114,12,0.55)]" />
          </span>
          <span className="text-brand-orange text-xs sm:text-sm font-semibold tracking-tight uppercase font-geist-mono">
            {eyebrow}
          </span>
        </div>

        {/* Main Heading */}
        <BlurText
          as="h2"
          delay={20}
          text={title}
          className="text-[28px] sm:text-4xl lg:text-[46px] font-normal text-brand-teal tracking-[-0.035em] leading-[1.12] mb-4 sm:mb-3 font-sora"
        />

        {/* Subtitle */}
        <BlurText
          as="p"
          delay={20}
          text={subtitle}
          className="text-text-muted font-sora text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-[1.3] mb-4 sm:mb-8 font-normal"
        />

        {/* Action Button */}
        <div>
          <DemoButton href={buttonHref} className="px-8 py-3.5 text-xs sm:text-sm">
            {buttonText}
          </DemoButton>
        </div>
      </div>
    </section>
  );
};

export default MakeYourNextMove;

