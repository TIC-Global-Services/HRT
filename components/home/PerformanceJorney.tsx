"use client";

import BlurText from "@/components/ui/BlurText";
import {
  CompareModelsTable,
  defaultCompareColumns,
  defaultCompareRows,
  type CompareModelColumn,
  type CompareModelRow,
} from "./CompareModel";

export interface PerformanceJorneyProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  includedLabel?: string;
  columns?: CompareModelColumn[];
  rows?: CompareModelRow[];
}

export default function PerformanceJorney({
  eyebrow = "COMPARE MODELS",
  title = "Choose your performance journey",
  subtitle = "Explore What Each Engagement Model Offers\nand Find the Right Approach for Your\nOrganization.",
  includedLabel = "WHAT'S INCLUDED",
  columns = defaultCompareColumns,
  rows = defaultCompareRows,
}: PerformanceJorneyProps) {
  return (
    <section
      id="performance-journey"
      aria-label="Choose your performance journey"
      className="w-full bg-[#F7F6F3] py-16 sm:py-20 lg:py-24 px-[5%]"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div>
          <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-[11px] sm:text-base font-semibold tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0" />
            <span>{eyebrow}</span>
          </p>

          <BlurText
            as="h2"
            text={title}
            delay={20}
            className="mt-2.5 text-[#254F5F] text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] leading-[1.12] font-sora"
          />
        </div>

        {/* <p className="font-sans text-sm sm:text-lg text-[#62737A] leading-[1.2] whitespace-pre-line lg:max-w-lg shrink-0">
          {subtitle}
        </p> */}
      </div>

      {/* Comparison Matrix Table */}
      <CompareModelsTable
        includedLabel={includedLabel}
        columns={columns}
        rows={rows}
        divideHeaderColumns
      />
    </section>
  );
}
