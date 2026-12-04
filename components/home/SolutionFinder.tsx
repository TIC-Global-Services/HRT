"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  type Variants,
} from "motion/react";
import {
  ArrowRight,
  Check,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Target,
  Users,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import BlurText from "@/components/ui/BlurText";
import { useMobileSlider } from "@/hooks/useMobileSlider";

export const solutionFilters = [
  "By need",
  "By industry",
  "By company size",
  "By role",
] as const;

export type SolutionFilter = (typeof solutionFilters)[number];

export type SolutionIconKey =
  | "discover"
  | "design"
  | "configure"
  | "enable"
  | "activate"
  | "evolve";

export interface SolutionModalDetails {
  phaseEyebrow: string;
  headline: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  whatWeDo: string[];
  outcome?: string;
}

export interface SolutionItem {
  title: string;
  description: string;
  tags: string;
  kicker?: string;
  iconKey?: SolutionIconKey;
  categories?: SolutionFilter[];
  slug?: string;
  featured?: boolean;
  modal?: SolutionModalDetails;
}

const defaultSolutions: SolutionItem[] = [
  {
    kicker: "DISCOVER",
    title: "Understand the organization",
    description:
      "Explore business context, organizational structure, culture and existing performance",
    tags: "Business Context, Structure, Culture",
    iconKey: "discover",
    modal: {
      phaseEyebrow: "PHASE 1 — DISCOVER",
      headline: "Understand the business\nbefore configuring the system",
      intro:
        "The first step is to understand how the organization operates, what it wants to achieve and how performance is currently managed. Claripa implementation begins with understanding the organization's realities rather than imposing a standard performance management process.",
      imageSrc: "/employee-experience-2.png",
      imageAlt: "Business leader reviewing organizational performance reports",
      whatWeDo: [
        "Understand business objectives, strategic priorities and growth plans.",
        "Study the organization structure, functions, reporting relationships and role expectations.",
        "Review the existing performance management process, if any.",
        "Understand current goal-setting practices, KRAs, KPIs and appraisal mechanisms.",
        "Identify challenges faced by leadership, HR, managers and employees.",
        "Assess performance culture, accountability, feedback practices and maturity.",
        "Identify gaps between business objectives and individual execution.",
      ],
      outcome:
        "A clear understanding of the organization's performance management maturity, challenges, expectations and opportunities for improvement.",
    },
  },
  {
    kicker: "DESIGN",
    title: "Build the performance blueprint",
    description:
      "Explore business context, organizational structure, culture and existing performance",
    tags: "Performance Blueprint, Strategy, Alignment",
    iconKey: "design",
    modal: {
      phaseEyebrow: "PHASE 2 — DESIGN",
      headline: "Create the organization's\nPerformance Management Blueprint",
      intro:
        "This is the most critical phase of the implementation. Before configuring Claripa, the organization needs to establish what performance means to it, what it expects from its employees and how performance will be measured.",
      imageSrc: "/about/what-drives-us.jpg",
      imageAlt: "Leadership team creating the Performance Management Blueprint",
      whatWeDo: [
        "Define the Performance Management philosophy and guiding principles.",
        "Establish the performance cycle and review frequency.",
        "Design the goal cascading framework — Organization → Function/Team → Individual.",
        "Define the approach for goals, KRAs, KPIs, tasks, contributions and measures.",
        "Establish performance expectations across roles and levels.",
        "Define employee, manager, skip-level and HR responsibilities.",
        "Establish feedback, check-ins and progress review mechanisms.",
        "Define the performance evaluation methodology and rating philosophy, where applicable.",
        "Establish performance improvement and development mechanisms.",
        "Define approval, moderation and calibration requirements, where applicable.",
      ],
    },
  },
  {
    kicker: "CONFIGURE",
    title: "Bring the blueprint into Claripa",
    description:
      "Explore business context, organizational structure, culture and existing performance",
    tags: "Configuration, Workflows, Claripa",
    iconKey: "configure",
    modal: {
      phaseEyebrow: "PHASE 3 — CONFIGURE",
      headline: "Translate the Blueprint\ninto Claripa.",
      intro:
        "Once the framework is agreed upon, Claripa is configured to reflect the organization's structure, performance philosophy and processes. The system should adapt to the organization—not the organization to the software.",
      imageSrc: "/real-world-impact-2.jpg",
      imageAlt: "Team configuring Claripa platform workflows on laptop",
      whatWeDo: [
        "Configure organization structure, departments, teams and reporting relationships.",
        "Set up employee profiles, roles and permissions.",
        "Establish performance cycles and timelines.",
        "Configure goal structures, KRAs, KPIs and relevant task/contribution workflows.",
        "Set up review, feedback and approval workflows.",
        "Configure notification, reminders and visibility.",
        "Establish dashboards and reporting views for employees, managers, HR and leadership.",
        "Validate data and ensure the configured system reflects the approved Performance Blueprint.",
      ],
      outcome:
        "Claripa is configured to mirror the organization's agreed Performance Management framework and is ready for user validation.",
    },
  },
  {
    kicker: "ENABLE",
    title: "Prepare people for the change",
    description:
      "Explore business context, organizational structure, culture and existing performance",
    tags: "Change Readiness, Enablement, Coaching",
    iconKey: "enable",
    modal: {
      phaseEyebrow: "PHASE 4 — ENABLE",
      headline: "Prepare managers and employees\nto own performance",
      intro:
        "A Performance Management System succeeds when people understand it, believe in it and use it correctly. Technology alone cannot change the quality of performance conversations.\nThis phase focuses on building the understanding and capability required across the organization.",
      imageSrc: "/along-with-team-claripa.png",
      imageAlt: "Enablement workshop preparing managers and employees",
      whatWeDo: [
        "Conduct leadership orientation on the Performance Management framework and expectations.",
        "Facilitate manager workshops on goal setting, coaching, feedback and performance conversations.",
        "Orient employees on their role in goal ownership, contributions, progress updates and feedback.",
        "Conduct HR orientation on process ownership, governance and system administration.",
        "Communicate the purpose, benefits, timelines and expectations of the new system.",
        "Provide user guides, FAQs and process documentation.",
        "Explain how Claripa will be used throughout the performance cycle, not just during appraisal time.",
      ],
    },
  },
  {
    kicker: "ACTIVATE",
    title: "Put performance into practice",
    description:
      "Explore business context, organizational structure, culture and existing performance",
    tags: "Execution, Check-ins, Daily Habits",
    iconKey: "activate",
    modal: {
      phaseEyebrow: "PHASE 5 — ACTIVATE",
      headline: "Launch the system and bring\nperformance management into everyday work.",
      intro:
        "Claripa goes live with a defined performance cycle, clearly communicated expectations and ownership at every level. The objective is to make performance management a part of the organization's rhythm.",
      imageSrc: "/insight-1.jpg",
      imageAlt: "Team launching Claripa in everyday workflows",
      whatWeDo: [
        "Launch Claripa for the defined employee population.",
        "Initiate organizational and individual goal setting.",
        "Cascade and align goals across functions, teams and individuals.",
        "Ensure employees understand their goals, measures and expected contributions.",
        "Facilitate manager review and approval of goals.",
        "Activate progress updates, tasks/contributions and feedback mechanisms.",
        "Monitor completion of key milestones and adoption.",
        "Support HR and managers during the initial operating period.",
        "Resolve operational issues and provide handholding during the initial cycle.",
      ],
    },
  },
  {
    kicker: "EVOLVE",
    title: "Make performance continuous",
    description:
      "Explore business context, organizational structure, culture and existing performance",
    tags: "Continuous Feedback, Insights, Growth",
    iconKey: "evolve",
    modal: {
      phaseEyebrow: "PHASE 6 — EVOLVE",
      headline: "Turn performance information\ninto meaningful action",
      intro:
        "Implementation does not end with go-live. The real value of Claripa begins when the organization starts using performance information to make better decisions, intervene at the right time and improve outcomes.",
      imageSrc: "/case-study-1.png",
      imageAlt: "Managers reviewing workforce analytics and growth trends",
      whatWeDo: [
        "Review adoption across employees, managers and leadership.",
        "Assess goal quality, alignment and clarity.",
        "Identify performance gaps, delays, risks and recurring challenges.",
        "Review manager engagement and effectiveness of check-ins.",
        "Identify high-performing teams, emerging strengths and development needs.",
        "Use available performance intelligence to identify patterns and trends.",
        "Conduct periodic reviews with HR and leadership.",
        "Recommend process refinements and enhancements.",
        "Strengthen the organization's performance management maturity over time.",
      ],
    },
  },
];

const ICON_MAP: Record<SolutionIconKey, React.ElementType> = {
  discover: Search,
  design: WandSparkles,
  configure: SlidersHorizontal,
  enable: Users,
  activate: Zap,
  evolve: RefreshCw,
};

const FALLBACK_ICONS: SolutionIconKey[] = [
  "discover",
  "design",
  "configure",
  "enable",
  "activate",
  "evolve",
];

export interface SolutionFinderProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  solutions?: SolutionItem[];
  showFilters?: boolean;
}

interface SolutionFinderCardProps {
  solution: SolutionItem;
  index: number;
  onSelect: () => void;
}

function SolutionFinderCard({
  solution,
  index,
  onSelect,
}: SolutionFinderCardProps) {
  const iconKey =
    solution.iconKey || FALLBACK_ICONS[index % FALLBACK_ICONS.length];
  const Icon = ICON_MAP[iconKey] || Search;
  const stepNumber = String(index + 1).padStart(2, "0");
  const kickerLabel =
    solution.kicker || solution.tags.split(",")[0]?.trim() || "APPROACH";

  const [isHovered, setIsHovered] = useState(false);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const pillX = useSpring(cursorX, { stiffness: 600, damping: 40, mass: 0.5 });
  const pillY = useSpring(cursorY, { stiffness: 600, damping: 40, mass: 0.5 });

  // Visibility is driven by pointer events (not CSS :hover) so the real cursor
  // is only hidden once the pill has a position to replace it with.
  const trackPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursorX.set(x);
    cursorY.set(y);
    if (!isHovered) {
      // Appear under the cursor instead of flying in from the last position
      pillX.jump(x);
      pillY.jump(y);
      setIsHovered(true);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
      onPointerLeave={() => setIsHovered(false)}
      // Cards rise in one after another across each row as they scroll into view
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col hover:z-10 shrink-0 md:shrink w-[86vw] max-w-[360px] md:max-w-none md:w-auto snap-center text-left rounded-[22px] sm:rounded-[24px] bg-white border border-[#EAE8E3] p-6 sm:p-7 lg:p-8 min-h-[260px] sm:min-h-[290px] lg:min-h-[310px] shadow-[0_2px_12px_rgba(0,0,0,0.025)] transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-brand-orange hover:shadow-[0_18px_40px_rgba(248,114,12,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange cursor-pointer ${
        isHovered ? "md:cursor-none" : ""
      }`}
    >
      {/* Warm wash that fades in behind the content on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-transparent via-transparent to-[#FFF1E6] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      <div className="relative flex flex-col justify-between flex-1 w-full">
        {/* Top Row: Soft Peach Icon Badge (Left) + 40px Geist Mono Number (Right) */}
        <div className="flex items-start justify-between w-full gap-4">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#FFF3EA] border border-[#FFE5D1] text-brand-orange flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white group-hover:-rotate-6 group-hover:scale-110">
            <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </div>

          <span
            aria-hidden="true"
            className="font-geist-mono text-[28px] sm:text-[34px] lg:text-[40px] font-normal text-[#B8BFC2] tracking-tight tabular-nums leading-none select-none transition-colors duration-300 group-hover:text-brand-orange"
          >
            {stepNumber}
          </span>
        </div>

        {/* Bottom Content: 12px Eyebrow, 22px Title, 16px Description */}
        <div className="mt-auto pt-10 sm:pt-12 w-full">
          <p className="font-geist-mono text-[11px] sm:text-[12px] font-semibold tracking-wider text-brand-orange uppercase mb-2 leading-none">
            {kickerLabel}
          </p>

          <h3 className="font-sora text-[18px] sm:text-[20px] lg:text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-[#142938] mb-2">
            {solution.title}
          </h3>

          <p className="font-sans text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.4] text-[#62737A]">
            {solution.description}
          </p>

          {/* Mobile / Touch Explore Hint */}
          <div className="mt-4 inline-flex items-center gap-1.5 font-geist-mono text-[11px] font-semibold uppercase tracking-wider text-brand-orange md:hidden">
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Explore pill that takes the place of the cursor (desktop) */}
      <motion.span
        aria-hidden="true"
        style={{ x: pillX, y: pillY }}
        className="pointer-events-none absolute top-0 left-0 z-20 hidden md:block"
      >
        <span
          className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-orange px-5 py-2.5 font-geist-mono text-xs font-semibold uppercase tracking-wider text-white shadow-[0_12px_28px_rgba(248,114,12,0.42)] transition-[opacity,scale] duration-200 ease-out ${
            isHovered ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        >
          Explore
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </motion.span>
    </motion.button>
  );
}

interface SolutionDetailModalProps {
  item: { solution: SolutionItem; index: number };
  onClose: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const overlayVariants: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.25, delay: 0.05 } },
  show: { opacity: 1, transition: { duration: 0.3 } },
};

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95, transition: { duration: 0.25, ease: "easeIn" } },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE_OUT, delayChildren: 0.15, staggerChildren: 0.05 },
  },
};

const photoVariants: Variants = {
  hidden: { scale: 1.15 },
  show: { scale: 1, transition: { duration: 1.1, ease: EASE_OUT } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

function SolutionDetailModal({ item, onClose }: SolutionDetailModalProps) {
  const { solution, index } = item;
  const kickerLabel =
    solution.kicker || solution.tags.split(",")[0]?.trim() || "DISCOVER";

  const modalData: SolutionModalDetails = solution.modal ?? {
    phaseEyebrow: `PHASE ${index + 1} - ${kickerLabel}`,
    headline: solution.title,
    intro: solution.description,
    imageSrc: "/employee-experience-2.png",
    imageAlt: solution.title,
    whatWeDo: [solution.description],
    outcome: `Clear measurable outcomes for ${solution.title}.`,
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      variants={overlayVariants}
      initial="hidden"
      animate="show"
      exit="hidden"
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#001A24]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-modal-title"
    >
      <motion.div
        variants={panelVariants}
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto md:overflow-hidden rounded-[22px] sm:rounded-[26px] bg-white border border-[#EAE8E3] shadow-2xl grid grid-cols-1 md:grid-cols-[46%_54%]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 md:bg-[#F7F6F3] hover:bg-[#ECE9E3] text-[#254F5F] flex items-center justify-center shadow-xs md:shadow-none transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Full-bleed Photo */}
        <div className="relative h-56 sm:h-68 md:h-auto md:min-h-[540px] w-full overflow-hidden bg-[#1E293B]">
          <motion.div variants={photoVariants} className="absolute inset-0">
          <Image
            src={modalData.imageSrc}
            alt={modalData.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 460px"
            className="object-cover object-center"
          />
          </motion.div>
        </div>

        {/* Right Column: Phase Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-9 bg-white md:max-h-[92vh] md:overflow-y-auto">
          <div>
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 font-geist-mono text-[11px] sm:text-xs font-semibold tracking-wider text-brand-orange uppercase pr-8">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0" />
              <span>{modalData.phaseEyebrow}</span>
            </motion.div>

            {/* Modal Headline */}
            <motion.h3
              variants={itemVariants}
              id="solution-modal-title"
              className="mt-2.5 font-sora text-xl sm:text-2xl lg:text-[36px] font-normal tracking-[-0.03em] leading-[1.18] text-[#254F5F] whitespace-pre-line pr-3"
            >
              {modalData.headline}
            </motion.h3>

            {/* Intro Paragraph */}
            <motion.p variants={itemVariants} className="mt-3 font-sora font-normal text-xs sm:text-base leading-[1.2] text-[#62737A] whitespace-pre-line">
              {modalData.intro}
            </motion.p>

            {/* WHAT WE DO Divider */}
            <motion.div variants={itemVariants} className="mt-5 mb-3.5 flex items-center gap-3">
              <span className="font-geist-mono text-[10px] sm:text-sm font-semibold tracking-wider text-[#62737A] uppercase shrink-0">
                WHAT WE DO
              </span>
              <span className="h-px flex-1 bg-[#EAE8E3]" aria-hidden="true" />
            </motion.div>

            {/* Checklist Items */}
            <ul className="space-y-2.5">
              {modalData.whatWeDo.map((bullet, idx) => (
                <motion.li variants={itemVariants} key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-[#FFF0E5] text-brand-orange flex items-center justify-center shrink-0"
                  >
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={2.5} />
                  </span>
                  <span className="font-sans text-xs sm:text-[14px] leading-[1.2] text-[#374B54]">
                    {bullet}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Outcome Callout Box (rendered only when outcome is present) */}
          {modalData.outcome && (
            <motion.div variants={itemVariants} className="mt-6 rounded-2xl bg-[#FFF4EB] border border-[#FCE1CB] p-4 sm:p-4.5 flex items-center gap-3.5 sm:gap-4">
              <div
                aria-hidden="true"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/85 border border-[#FADAC0] text-brand-orange flex items-center justify-center shrink-0"
              >
                <Target className="w-5 h-5" strokeWidth={1.8} />
              </div>

              <div className="min-w-0">
                <p className="font-geist-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-brand-orange uppercase">
                  OUTCOME
                </p>
                <p className="font-sans text-xs sm:text-[13px] leading-[1.4] text-[#374B54] mt-0.5">
                  {modalData.outcome}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SolutionFinder({
  eyebrow = "OUR APPROACH",
  title = "From Organizational Understanding to\nEveryday Performance",
  description,
  solutions = defaultSolutions,
  showFilters = false,
}: SolutionFinderProps) {
  const [activeFilter, setActiveFilter] = useState<SolutionFilter>("By need");
  const [selectedSolution, setSelectedSolution] = useState<{
    solution: SolutionItem;
    index: number;
  } | null>(null);

  const filteredSolutions = useMemo(() => {
    if (!showFilters) return solutions;
    return solutions.filter(
      (solution) =>
        !solution.categories || solution.categories.includes(activeFilter),
    );
  }, [activeFilter, solutions, showFilters]);

  const { sliderRef, activeSlide, updateScrollState, scrollToSlide } =
    useMobileSlider(filteredSolutions.length);

  return (
    <section
      className="w-full bg-[#F7F6F3] py-16 sm:py-20 lg:py-24 px-[5%] overflow-hidden"
      id="solution-finder"
    >
      <div className="flex flex-col items-center text-center px-4 max-w-4xl mx-auto mb-10 sm:mb-14">
        <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-sm font-semibold tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]" />
          {eyebrow}
        </p>

        <BlurText
          as="h2"
          text={title}
          delay={20}
          className="mt-3 text-[#254F5F] text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] leading-[1.12] font-sora"
        />

        {description && (
          <BlurText
            as="p"
            text={description}
            delay={20}
            className="mt-3 text-[#62737A] font-sora text-sm sm:text-base md:text-lg leading-[1.35]"
          />
        )}
      </div>

      {/* Optional Filter Tabs */}
      {showFilters && (
        <div
          aria-label="Filter solutions"
          className="flex flex-wrap justify-center gap-2 sm:gap-3 my-7 sm:my-8"
          role="group"
        >
          {solutionFilters.map((filter) => {
            const count = solutions.filter(
              (s) => !s.categories || s.categories.includes(filter),
            ).length;
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                type="button"
                className={`inline-flex min-h-[38px] items-center justify-center gap-2 px-4 rounded-full border font-geist-mono text-[10px] font-medium tracking-wide uppercase transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b0a] ${
                  isActive
                    ? "border-[#285768] bg-[#285768] text-white"
                    : "border-[#dfe4e5] bg-transparent text-[#526972] hover:border-[#a6bac0]"
                }`}
              >
                <span>{filter}</span>
                <span className={isActive ? "text-[#ff6b0a]" : "text-[#8d999c]"}>
                  ({String(count).padStart(2, "0")})
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Mobile Slider / Tablet & Desktop 3x2 Cards Grid */}
      <div
        ref={sliderRef}
        onScroll={updateScrollState}
        className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory scrollbar-none pb-4 md:pb-0 -mx-[5%] px-[5%] md:mx-0 md:px-0 w-auto md:w-full"
      >
        <MotionConfig reducedMotion="user">
          {filteredSolutions.map((solution, index) => (
            <SolutionFinderCard
              key={`${solution.title}-${index}`}
              solution={solution}
              index={index}
              onSelect={() => setSelectedSolution({ solution, index })}
            />
          ))}
        </MotionConfig>
      </div>

      {/* Pagination Indicator Dots (Mobile Only) */}
      <div
        className="flex items-center justify-center gap-2 mt-3 md:hidden"
        aria-hidden="true"
      >
        {filteredSolutions.map((solution, idx) => (
          <button
            key={`${solution.title}-dot-${idx}`}
            type="button"
            onClick={() => scrollToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeSlide === idx
                ? "w-8 bg-brand-orange"
                : "w-5 bg-[#CBD3D7] hover:bg-zinc-400"
            }`}
          />
        ))}
      </div>

      {/* Phase Detail Split Modal */}
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {selectedSolution && (
            <SolutionDetailModal
              item={selectedSolution}
              onClose={() => setSelectedSolution(null)}
            />
          )}
        </AnimatePresence>
      </MotionConfig>
    </section>
  );
}
