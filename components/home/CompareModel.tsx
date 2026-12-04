"use client";

import React from "react";
import { Check, Layers, Navigation } from "lucide-react";
import BlurText from "@/components/ui/BlurText";

export interface CompareModelColumn {
  id: "guided" | "transform" | "partner" | string;
  title: string;
  subtitle: string;
  icon: "guided" | "transform" | "partner";
}

export interface CompareModelRow {
  feature: string;
  values: Record<string, boolean>;
}

export interface CompareModelProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  includedLabel?: string;
  columns?: CompareModelColumn[];
  rows?: CompareModelRow[];
}

export const defaultCompareColumns: CompareModelColumn[] = [
  {
    id: "guided",
    title: "Claripa Guided",
    subtitle: "GUIDED IMPLEMENTATION",
    icon: "guided",
  },
  {
    id: "transform",
    title: "Claripa Transform",
    subtitle: "CONSULTING-LED",
    icon: "transform",
  },
  {
    id: "partner",
    title: "Claripa Partner",
    subtitle: "MANAGED PERFORMANCE",
    icon: "partner",
  },
];

export const defaultCompareRows: CompareModelRow[] = [
  {
    feature: "Performance Management framework",
    values: { guided: false, transform: true, partner: true },
  },
  {
    feature: "Claripa platform implementation",
    values: { guided: true, transform: true, partner: true },
  },
  {
    feature: "Manager & employee enablement",
    values: { guided: false, transform: true, partner: true },
  },
  {
    feature: "Performance health checks",
    values: { guided: false, transform: false, partner: true },
  },
  {
    feature: "Leadership advisory",
    values: { guided: false, transform: false, partner: true },
  },
];

function ModelHeaderIcon({ kind }: { kind: CompareModelColumn["icon"] }) {
  if (kind === "guided") {
    return <Navigation className="w-4 h-4 -rotate-12" strokeWidth={1.8} aria-hidden="true" />;
  }
  if (kind === "transform") {
    return <Layers className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />;
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-4 h-4"
      aria-hidden="true"
    >
      <circle cx="9.5" cy="12" r="4.5" />
      <circle cx="14.5" cy="12" r="4.5" />
    </svg>
  );
}

export interface CompareModelsTableProps {
  includedLabel?: string;
  columns?: CompareModelColumn[];
  rows?: CompareModelRow[];
  divideHeaderColumns?: boolean;
}

export function CompareModelsTable({
  includedLabel = "WHAT'S INCLUDED",
  columns = defaultCompareColumns,
  rows = defaultCompareRows,
  divideHeaderColumns = false,
}: CompareModelsTableProps) {
  return (
    <div className="rounded-[20px] sm:rounded-[24px] border border-[#E6E4DE] bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <div className="min-w-[680px] w-full">
          {/* Table Header */}
          <div
            className={`grid grid-cols-[1.35fr_1fr_1fr_1fr] bg-[#F7F6F3] border-b border-[#EAE8E3] ${
              divideHeaderColumns ? "divide-x divide-[#EAE8E3]" : ""
            }`}
          >
            <div className="px-5 sm:px-7 py-5 sm:py-6 flex items-center font-geist-mono text-[10px] sm:text-[11px] font-medium tracking-wider text-[#62737A] uppercase">
              {includedLabel}
            </div>

            {columns.map((col) => (
              <div
                key={col.id}
                className="px-4 sm:px-5 py-5 sm:py-6 flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-xl bg-[#FFF0E5] border border-[#FDE0C8] text-brand-orange flex items-center justify-center shrink-0"
                >
                  <ModelHeaderIcon kind={col.icon} />
                </span>

                <div className="min-w-0">
                  <p className="font-sora text-sm sm:text-[15px] font-semibold text-[#142938] leading-tight truncate">
                    {col.title}
                  </p>
                  <p className="font-geist-mono text-[9.5px] sm:text-[10px] font-medium tracking-wider text-brand-orange uppercase mt-0.5 truncate">
                    {col.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Feature Rows */}
          <div className="divide-y divide-[#F0EFEA]">
            {rows.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-[1.35fr_1fr_1fr_1fr] divide-x divide-[#F0EFEA] hover:bg-[#FAF9F7]/70 transition-colors"
              >
                <div className="px-5 sm:px-7 py-4 sm:py-5 flex items-center font-sans text-[13.5px] sm:text-[14.5px] font-medium text-[#254F5F] leading-[1.35]">
                  {row.feature}
                </div>

                {columns.map((col) => {
                  const isIncluded = Boolean(row.values[col.id]);
                  return (
                    <div
                      key={`${row.feature}-${col.id}`}
                      className="px-4 py-4 sm:py-5 flex items-center justify-center"
                    >
                      {isIncluded ? (
                        <span
                          aria-label="Included"
                          className="w-6 h-6 rounded-full bg-[#FFEFE3] text-brand-orange flex items-center justify-center"
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                      ) : (
                        <span
                          aria-label="Not included"
                          className="text-[#B8BFC2] text-sm font-medium select-none"
                        >
                          —
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompareModel({
  eyebrow = "COMPARE MODELS",
  title = "Choose your performance journey",
  subtitle = "See what each engagement\nmodel includes.",
  includedLabel = "WHAT'S INCLUDED",
  columns = defaultCompareColumns,
  rows = defaultCompareRows,
}: CompareModelProps) {
  return (
    <section
      id="compare-models"
      aria-label="Compare engagement models"
      className="w-full bg-[#F7F6F3] py-16 sm:py-20 lg:py-24 px-[5%]"
    >
      {/* Main Rounded Card Shell */}
      <div className="relative rounded-[24px] sm:rounded-[32px] bg-white border border-[#EAE8E3] p-6 sm:p-10 lg:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
        {/* Top-Right Decorative Stepped Peach Gradient Bars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-4 sm:right-10 flex items-start opacity-85"
        >
          <span className="w-10 sm:w-14 h-20 sm:h-24 bg-gradient-to-b from-[#FADAC2] via-[#FDEADB]/60 to-transparent" />
          <span className="w-10 sm:w-14 h-16 sm:h-20 bg-gradient-to-b from-[#FBE0CC] via-[#FDEADB]/55 to-transparent" />
          <span className="w-10 sm:w-14 h-12 sm:h-14 bg-gradient-to-b from-[#FCE6D5] via-[#FDEADB]/50 to-transparent" />
          <span className="w-10 sm:w-14 h-7 sm:h-8 bg-gradient-to-b from-[#FDECE0] to-transparent" />
        </div>

        {/* Header Row */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]" />
              <span>{eyebrow}</span>
            </p>

            <BlurText
              as="h2"
              text={title}
              delay={20}
              className="mt-2.5 text-[#254F5F] text-[26px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.035em] leading-[1.15] font-sora"
            />
          </div>

          <p className="font-sans text-sm sm:text-[15px] text-[#62737A] leading-[1.45] whitespace-pre-line lg:max-w-[230px] shrink-0">
            {subtitle}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="relative z-10">
          <CompareModelsTable
            includedLabel={includedLabel}
            columns={columns}
            rows={rows}
          />
        </div>
      </div>
    </section>
  );
}
