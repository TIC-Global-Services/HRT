"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Compass,
  Cpu,
  FileText,
  GraduationCap,
  TrendingUp,
  UserCog,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig, type Variants } from "motion/react";
import BlurText from "@/components/ui/BlurText";

interface Capability {
  title: string;
  description: string;
  icon: LucideIcon;
}

const capabilities: Capability[] = [
  {
    title: "HR Strategy &\nAdvisory",
    icon: Compass,
    description:
      "Translate business priorities into a clear, actionable HR roadmap that strengthens organizational capability and supports business growth. Build people strategies that evolve with your business and create long-term impact.",
  },
  {
    title: "Workforce Planning & Talent\nAcquisition",
    icon: Users,
    description:
      "Plan the workforce, roles and capabilities required to meet current business needs and future growth. Identify and attract talent across Mid-Level, Senior Leadership and CXO positions through focused recruitment strategies.",
  },
  {
    title: "Talent &\nLeadership Development",
    icon: GraduationCap,
    description:
      "Build structured talent practices that strengthen attraction, development, retention, succession and leadership readiness. Create a talent pipeline that enables organizational continuity and prepares people for future roles.",
  },
  {
    title: "Performance\nManagement",
    icon: TrendingUp,
    description:
      "Design performance management frameworks that connect organizational goals with individual contribution, accountability and outcomes. Strengthen leadership effectiveness, performance conversations and team execution.",
  },
  {
    title: "Compensation &\nBenefits Design",
    icon: Wallet,
    description:
      "Develop equitable, competitive and business-aligned compensation structures that attract, motivate and retain talent. Evaluate benefits programs to balance employee needs, market competitiveness and organizational value.",
  },
  {
    title: "HR Operations &\nEmployee Experience",
    icon: UserCog,
    description:
      "Manage and streamline end-to-end employee lifecycle processes, from onboarding and employee administration to separation. Build efficient, consistent and reliable HR operations that enhance employee experience and operational effectiveness.",
  },
  {
    title: "HR Policies &\nProcess Excellence",
    icon: FileText,
    description:
      "Develop comprehensive HR Policy Manuals, process documentation and Standard Operating Procedures aligned with business requirements. Establish clarity, consistency and governance across people practices and employee processes.",
  },
  {
    title: "HR Transformation &\nDigitalization",
    icon: Cpu,
    description:
      "Transform HR operating models, processes, systems and capabilities to meet evolving business needs. Enable HR to move beyond administration towards a more strategic, agile and technology-enabled function.",
  },
];

// Scale and fade only: moving cards down would make the sideways track scroll vertically too
const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  shown: (index: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut", delay: (index % 3) * 0.12 },
  }),
};

/** Orange glow seen through vertical flutes, in the corner of the highlighted card */
function CornerFlutes() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 right-0 h-[38%] w-[56%] opacity-0 transition-opacity duration-500 group-data-[active=true]:opacity-100"
      style={{
        background:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.7) 0, rgba(255,255,255,0) 38px, rgba(255,255,255,0.7) 39px), radial-gradient(ellipse 100% 100% at 100% 82%, #ec5a28 0%, rgba(240,106,37,0.55) 32%, rgba(248,120,12,0) 72%)",
        maskImage: "radial-gradient(ellipse 100% 100% at 100% 100%, black 35%, transparent 90%)",
      }}
    />
  );
}

export default function HRCapabilities() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(3);
  const [perPage, setPerPage] = useState(3);
  const [hovered, setHovered] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  // The track is a native snap scroller, so swiping and keyboard scrolling work too
  const measure = useCallback(() => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const visible = Math.max(1, Math.round((track.clientWidth + gap) / (card.offsetWidth + gap)));
    const pages = Math.ceil(capabilities.length / visible);
    const end = track.scrollWidth - track.clientWidth;
    // The last page can be short, so reaching the end counts as being on it
    const current =
      track.scrollLeft >= end - 2 ? pages - 1 : Math.round(track.scrollLeft / (track.clientWidth + gap));

    setPerPage(visible);
    setPageCount(pages);
    setPage(Math.min(current, pages - 1));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure]);

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollTo({ left: target * (track.clientWidth + gap), behavior: "smooth" });
  };

  const firstVisible = Math.min(page * perPage, capabilities.length - perPage);
  const activeIndex = hovered ?? firstVisible;

  return (
    <MotionConfig reducedMotion="user">
      <section aria-label="HR capabilities" className="px-[5%] py-12 sm:py-16 lg:py-20">
        <div className="mb-8 sm:mb-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-sm font-semibold uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]" />
              Capabilities
            </p>
            <BlurText
              as="h2"
              delay={60}
              text="HR capabilities, end to end"
              className="text-[#254F5F] font-sora text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] leading-[1.12]"
            />
          </div>
          <p className="max-w-xl font-sora text-sm sm:text-lg text-[#62737A] leading-[1.35] tracking-[-0.01em]">
            We bring together strategic HR expertise and practical solutions to help organizations
            strengthen their people practices, improve performance and build future-ready workplaces.
          </p>
        </div>

        {/* Revealed from the track, so cards still off to the side are ready before you reach them */}
        <motion.ul
          ref={trackRef}
          initial="hidden"
          animate={revealed ? "shown" : "hidden"}
          onViewportEnter={() => setRevealed(true)}
          viewport={{ once: true, amount: 0.2 }}
          onScroll={measure}
          className="flex snap-x snap-mandatory gap-4 sm:gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {capabilities.map(({ title, description, icon: Icon }, index) => (
            <motion.li
              key={title}
              variants={cardVariants}
              custom={index}
              onPointerEnter={() => setHovered(index)}
              onPointerLeave={() => setHovered(null)}
              data-active={index === activeIndex}
              className="group @container relative flex shrink-0 snap-start basis-full sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]"
            >
              <div className="relative flex w-full min-h-[400px] @md:min-h-[100cqw] flex-col justify-end overflow-hidden rounded-[28px] border border-transparent bg-white p-6 @md:p-9 transition-colors duration-300 group-data-[active=true]:border-brand-orange">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[0.22em] -right-[0.03em] font-geist-mono text-[40cqw] font-bold leading-none text-[#B1B8BC] transition-transform duration-500 ease-out group-data-[active=true]:translate-y-[0.04em]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <CornerFlutes />

                <div className="relative pt-[28cqw]">
                  <span className="mb-8 @md:mb-10 flex size-16 @md:size-[86px] items-center justify-center rounded-[20px] border border-[#F8780C]/20 bg-[#FEF4EC] text-[#F8780C] transition-transform duration-300 group-data-[active=true]:-rotate-6">
                    <Icon className="size-6 @md:size-8" strokeWidth={1.8} />
                  </span>
                  <h3 className="mb-3 whitespace-pre-line font-sora text-xl @md:text-[27px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#254F5F]">
                    {title}
                  </h3>
                  <p className="font-sora text-sm @md:text-base leading-[1.4] tracking-[-0.02em] text-[#62737A]">
                    {description}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {pageCount > 1 && (
          <div className="mt-8 flex justify-center gap-2 sm:gap-3">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show capabilities page ${index + 1}`}
                aria-current={index === page}
                className="cursor-pointer py-2"
              >
                <span
                  className={`block h-1 rounded-full transition-colors duration-300 ${
                    pageCount > 4 ? "w-6" : "w-16 sm:w-[90px]"
                  } ${index === page ? "bg-brand-orange" : "bg-[#B1B8BC]"}`}
                />
              </button>
            ))}
          </div>
        )}
      </section>
    </MotionConfig>
  );
}
