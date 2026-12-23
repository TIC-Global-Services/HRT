import React from "react";
import BlurText from "@/components/ui/BlurText";

export interface LegalSection {
  heading: string;
  body: React.ReactNode;
}

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export default function LegalPage({ title, lastUpdated, sections }: LegalPageProps) {
  return (
    <div className="w-full bg-[#F7F6F3] text-[#142938] font-sora min-h-screen py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="mb-12 text-left">
          <p className="font-geist-mono text-xs uppercase tracking-widest text-[#F06A25] font-semibold mb-3">
            LEGAL & COMPLIANCE
          </p>
          <BlurText
            as="h1"
            text={title}
            delay={20}
            className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#002E40] mb-4"
          />
          <p className="text-sm text-zinc-500 font-geist-mono">Last updated: {lastUpdated}</p>
        </div>

        <div className="bg-white rounded-[24px] border border-[#ECE8E2] p-8 sm:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-8 text-sm sm:text-base leading-relaxed text-[#4A5D66]">
          {sections.map((section, index) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-[#002E40]">
                {index + 1}. {section.heading}
              </h2>
              {section.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
