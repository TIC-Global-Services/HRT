"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { motion, MotionConfig, useAnimate, useInView, useReducedMotion } from "motion/react";
import { FlutedDrift } from "@/components/shared/FlutedHover";
import SectionEyebrow from "@/components/shared/SectionEyebrow";
import BlurText from "@/components/ui/BlurText";

interface Capability {
  title: string;
  /** File name in /public/about-us/hr */
  image: string;
  /** Horizontal point kept in view where the tall desktop slot crops the photo */
  focus: string;
  description: string;
}

const capabilities: Capability[] = [
  {
    title: "HR Strategy & Advisory",
    image: "hr-strategy",
    focus: "29%",
    description:
      "Translate business priorities into a clear, actionable HR roadmap that strengthens organizational capability and supports business growth. Build people strategies that evolve with your business and create long-term impact.",
  },
  {
    title: "Workforce Planning & Talent Acquisition",
    image: "workfoce-planning",
    focus: "50%",
    description:
      "Plan the workforce, roles and capabilities required to meet current business needs and future growth. Identify and attract talent across Mid-Level, Senior Leadership and CXO positions through focused recruitment strategies.",
  },
  {
    title: "Talent & Leadership Development",
    image: "talent-leadership",
    focus: "50%",
    description:
      "Build structured talent practices that strengthen attraction, development, retention, succession and leadership readiness. Create a talent pipeline that enables organizational continuity and prepares people for future roles.",
  },
  {
    title: "Performance Management",
    image: "perf-management",
    focus: "41%",
    description:
      "Design performance management frameworks that connect organizational goals with individual contribution, accountability and outcomes. Strengthen leadership effectiveness, performance conversations and team execution.",
  },
  {
    title: "Compensation & Benefits Design",
    image: "comp-benefits",
    focus: "64%",
    description:
      "Develop equitable, competitive and business-aligned compensation structures that attract, motivate and retain talent. Evaluate benefits programs to balance employee needs, market competitiveness and organizational value.",
  },
  {
    title: "HR Operations & Employee Experience",
    image: "hr-ops-emp-ex",
    focus: "55%",
    description:
      "Manage and streamline end-to-end employee lifecycle processes, from onboarding and employee administration to separation. Build efficient, consistent and reliable HR operations that enhance employee experience and operational effectiveness.",
  },
  {
    title: "HR Policies & Process Excellence",
    image: "hr-policies",
    focus: "64%",
    description:
      "Develop comprehensive HR Policy Manuals, process documentation and Standard Operating Procedures aligned with business requirements. Establish clarity, consistency and governance across people practices and employee processes.",
  },
  {
    title: "HR Transformation & Digitalization",
    image: "hr-transformation",
    focus: "59%",
    description:
      "Transform HR operating models, processes, systems and capabilities to meet evolving business needs. Enable HR to move beyond administration towards a more strategic, agile and technology-enabled function.",
  },
];

// The open square is this many times wider than a closed one
const OPEN_GROW = 9.5;
const UNITS = capabilities.length - 1 + OPEN_GROW;
const SLIDE = { duration: 0.6, ease: [0.4, 0, 0.2, 1] } as const;
const OPEN_WIDTH = `${(OPEN_GROW / UNITS) * 100}cqw`;

export default function HRCapabilities() {
  const [open, setOpen] = useState(0); // -1 when all are closed, on small screens only
  const [kingRef, animateKing] = useAnimate<HTMLDivElement>();
  const reducedMotion = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boardRef, { amount: 0.3 });
  const [hovered, setHovered] = useState(false); // holds the timer so people can finish reading

  const moveTo = (index: number) => {
    if (!reducedMotion && kingRef.current) {
      const from = Math.max(open, 0);
      const step = index > from ? 1 : -1;
      const distance = Math.abs(index - from);
      animateKing(
        "[data-king]",
        { y: [0, -14 - distance * 3, 0], rotate: [0, step * 10, 0] },
        { duration: 0.65, ease: "easeInOut" }
      );
    }
    setOpen(index);
  };

  const select = (index: number) => {
    if (index !== open) moveTo(index);
    // Stacked rows can close again; the desktop board always keeps one square open
    else if (!window.matchMedia("(min-width: 1024px)").matches) setOpen(-1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section aria-label="HR capabilities" className="px-[5%] pt-16 pb-12 sm:pb-16 lg:pt-[clamp(64px,8vw,130px)] lg:pb-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-15">
          <div>
            <SectionEyebrow showDot className="mb-3">Capabilities</SectionEyebrow>
            <BlurText
              as="h2"
              delay={60}
              text="HR capabilities, end to end"
              className="text-[#002E40] font-sora text-[30px] sm:text-4xl lg:text-[clamp(38px,3.2vw,62px)] font-normal tracking-[-0.035em] leading-[1.12]"
            />
          </div>
          <p className="max-w-[34em] font-sora text-base leading-normal text-[#556A74] lg:text-[clamp(16px,1.25vw,21px)]">
            We bring together strategic HR expertise and practical solutions to help organizations
            strengthen their people practices, improve performance and build future-ready workplaces.
          </p>
        </div>

        {/* One rank of a chessboard: the king stands on the open square */}
        <motion.div
          ref={boardRef}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="@container relative mt-9 lg:mt-26"
        >
          <div
            ref={kingRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-full z-10 hidden h-18 lg:block"
          >
            <motion.div
              initial={false}
              animate={{ x: `${(Math.max(open, 0) / UNITS) * 100}%` }}
              transition={SLIDE}
              className="absolute inset-0"
            >
              <div data-king className="absolute -bottom-[5px] left-[66px] h-full origin-bottom">
                <Image src="/about/capabilities/king.webp" alt="" width={682} height={1024} sizes="48px" className="h-full w-auto max-w-none" />
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[28px] lg:h-[clamp(500px,36vw,680px)] lg:flex-row">
            {capabilities.map(({ title, description, image, focus }, index) => {
              const isOpen = index === open;
              const number = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={title}
                  data-open={isOpen}
                  className="group relative overflow-hidden bg-white even:bg-[#E2E9EB] data-[open=true]:bg-white has-[button:focus-visible]:outline-2 has-[button:focus-visible]:-outline-offset-4 has-[button:focus-visible]:outline-brand-orange motion-safe:transition-[flex-grow,background-color] motion-safe:duration-600 ease-[cubic-bezier(.4,0,.2,1)] lg:min-w-0 lg:shrink lg:basis-0"
                  style={{ flexGrow: isOpen ? OPEN_GROW : 1 }}
                >
                  {isOpen && inView && <FlutedDrift />}

                  <h3 className="relative z-1 font-normal lg:absolute lg:inset-0 lg:transition-opacity lg:duration-300 lg:group-data-[open=true]:pointer-events-none lg:group-data-[open=true]:opacity-0">
                    <button
                      type="button"
                      id={`capability-${number}`}
                      aria-expanded={isOpen}
                      aria-controls={`capability-panel-${number}`}
                      onClick={() => select(index)}
                      className="flex min-h-16 w-full cursor-pointer items-center gap-3.5 px-5 py-3.5 text-left font-sora text-[17px] tracking-[-0.02em] text-[#1F4858] outline-none lg:h-full lg:flex-col lg:justify-between lg:px-0 lg:py-[22px] lg:text-[clamp(15px,1.2vw,20px)]"
                    >
                      <span className="font-geist-mono text-sm font-semibold leading-none text-[#C04D00] group-data-[open=true]:text-[#002E40]">{number}</span>
                      <span className="motion-safe:transition-transform motion-safe:duration-500 lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl] lg:group-hover:-translate-y-2">
                        {title}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className="ml-auto size-5 flex-none text-[#C04D00] group-data-[open=true]:text-[#002E40] transition-transform duration-300 group-data-[open=true]:rotate-180 lg:hidden"
                      />
                    </button>
                  </h3>

                  {/* Fixed to its open width on desktop, so text does not reflow while the square widens */}
                  <div
                    id={`capability-panel-${number}`}
                    role="region"
                    aria-labelledby={`capability-${number}`}
                    inert={!isOpen}
                    className="relative grid grid-rows-[0fr] motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 group-data-[open=true]:grid-rows-[1fr] lg:absolute lg:inset-y-0 lg:left-0 lg:w-(--open-width) lg:grid-rows-[1fr] lg:opacity-0 lg:group-data-[open=true]:opacity-100 lg:group-data-[open=true]:delay-150"
                    style={{ "--open-width": OPEN_WIDTH } as CSSProperties}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="grid gap-4 px-5 pb-[22px] lg:h-full lg:grid-cols-[1fr_0.88fr] lg:gap-[clamp(20px,2.4vw,48px)] lg:py-[18px] lg:pr-[18px] lg:pl-[clamp(24px,2.6vw,48px)]">
                        <div className="flex flex-col justify-end lg:pt-2.5 lg:pb-[clamp(8px,1.2vw,24px)]">
                          <span
                            aria-hidden="true"
                            className="mb-auto hidden font-geist-mono text-[clamp(60px,6.4vw,124px)] font-semibold leading-none text-[#254F5F]/55 lg:block"
                          >
                            {number}
                          </span>
                          <p
                            aria-hidden="true"
                            className="mb-3.5 hidden font-sora text-[clamp(24px,2.3vw,44px)] leading-[1.14] tracking-[-0.03em] text-[#002E40] lg:block"
                          >
                            {title}
                          </p>
                          <p className="font-sora text-[15px] leading-[1.55] text-[#556A74] lg:text-[clamp(15px,1.08vw,20px)]">
                            {description}
                          </p>
                        </div>
                        <div className="relative -order-1 aspect-[1.5] overflow-hidden rounded-[18px] lg:order-none lg:aspect-auto">
                          <Image
                            src={`/about-us/hr/${image}.png`}
                            alt=""
                            fill
                            sizes="(max-width: 1024px) 85vw, 52vw"
                            className="object-cover motion-safe:transition-transform motion-safe:duration-1000 lg:scale-110 lg:group-data-[open=true]:scale-100"
                            style={{ objectPosition: `${focus} 50%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Desktop only: on small screens an opening row would push the page around while reading.
            The filling bar is also the timer, so hiding it (or reduced motion) stops the changes. */}
        <div className="mt-6 hidden items-center justify-center gap-3 motion-safe:lg:flex">
          {capabilities.map(({ title }, index) => (
            <span key={title} aria-hidden="true" className="h-1 w-10 overflow-hidden rounded-full bg-[#CBD3D5]">
              {index === open && (
                <span
                  onAnimationEnd={() => moveTo((open + 1) % capabilities.length)}
                  className="block h-full origin-left rounded-full bg-brand-orange animate-[capability-timer_10s_linear_both]"
                  style={{ animationPlayState: inView && !hovered ? "running" : "paused" }}
                />
              )}
            </span>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
