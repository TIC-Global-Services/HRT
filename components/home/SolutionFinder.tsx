"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Check } from "lucide-react";
import BlurText from "@/components/ui/BlurText";

export interface SolutionItem {
  kicker: string;
  title: string;
  description: string;
  intro?: string;
  outcome?: string;
  points: string[];
  imageSrc: string;
  imageAlt: string;
}

const defaultSolutions: SolutionItem[] = [
  {
    kicker: "DISCOVER",
    title: "We learn how you work",
    description:
      "Your business priorities, structure, culture and what you do today for performance.",
    intro:
      "Implementation starts with your organization's realities, not a standard performance process imposed on you.",
    outcome:
      "A clear view of your performance maturity, challenges and opportunities for improvement.",
    points: [
      "Business objectives, strategic priorities and growth plans",
      "Organization structure, reporting lines and role expectations",
      "Current goal-setting, KRAs, KPIs and appraisal practices",
      "Challenges faced by leadership, HR, managers and employees",
      "Gaps between business objectives and individual execution",
      "Performance culture, accountability and feedback maturity",
    ],
    imageSrc: "/employee-experience-2.png",
    imageAlt: "Business leader reviewing organizational performance reports",
  },
  {
    kicker: "DESIGN",
    title: "We build your blueprint",
    description:
      "Your goals, roles, measures and review rhythm, agreed with your leadership.",
    intro:
      "Before anything is configured, we agree what performance means to you and how it will be measured.",
    points: [
      "Performance philosophy, cycle and review frequency",
      "Goal cascading from organization to team to individual",
      "Goals, KRAs, KPIs and expectations for every role and level",
      "Clear responsibilities for employees, managers and HR",
      "Feedback, check-ins and performance evaluation method",
      "Performance improvement, development and calibration",
    ],
    imageSrc: "/about/what-drives-us.jpg",
    imageAlt: "Leadership team creating the Performance Management Blueprint",
  },
  {
    kicker: "CONFIGURE",
    title: "We set Claripa up around you",
    description: "Your structure, goals, workflows and access, ready for your people.",
    intro:
      "The system adapts to your organization, not your organization to the software.",
    outcome:
      "Claripa mirrors your agreed framework and is ready for user validation.",
    points: [
      "Organization structure, departments and reporting relationships",
      "Employee profiles, roles and permissions",
      "Performance cycles, goal structures and timelines",
      "Review, feedback and approval workflows with reminders",
      "Dashboards for employees, managers, HR and leadership",
      "Data validation against the approved blueprint",
    ],
    imageSrc: "/real-world-impact-2.jpg",
    imageAlt: "Team configuring Claripa platform workflows on laptop",
  },
  {
    kicker: "ENABLE",
    title: "You go live with support",
    description:
      "Goal setting, check-ins, feedback and reviews, run with our team beside you.",
    intro:
      "Technology alone cannot change performance conversations, so we build understanding and capability across your teams.",
    points: [
      "Leadership orientation on the framework and expectations",
      "Manager workshops on goal setting, coaching and feedback",
      "Employee onboarding on goal ownership and progress updates",
      "HR orientation on process ownership and administration",
      "Clear communication, user guides and FAQs",
      "Guidance on using Claripa all cycle, not just at appraisal time",
    ],
    imageSrc: "/along-with-team-claripa.png",
    imageAlt: "Enablement workshop preparing managers and employees",
  },
  {
    kicker: "ACTIVATE",
    title: "You keep getting better",
    description: "Adoption tracking and insights show what to fix next, cycle after cycle.",
    intro:
      "Claripa goes live with a defined cycle, clear expectations and ownership at every level.",
    points: [
      "Launch for your defined employee population",
      "Goals set and aligned across functions, teams and individuals",
      "Manager review and approval of goals",
      "Progress updates, tasks and feedback switched on",
      "Hands-on support for HR and managers in the first cycle",
      "Milestone and adoption monitoring, with issues resolved early",
    ],
    imageSrc: "/insight-1.jpg",
    imageAlt: "Team launching Claripa in everyday workflows",
  },
  {
    kicker: "EVOLVE",
    title: "Make performance management continuous",
    description: "Insights, interventions, feedback, adoption and improvement.",
    intro:
      "Implementation does not end at go-live. Performance information turns into better, timely decisions.",
    points: [
      "Adoption review across employees, managers and leadership",
      "Goal quality, alignment and clarity checks",
      "Early sight of performance gaps, delays and risks",
      "High-performing teams, strengths and development needs",
      "Periodic reviews with HR and leadership to refine the process",
      "Manager check-in engagement and effectiveness",
    ],
    imageSrc: "/case-study-1.png",
    imageAlt: "Managers reviewing workforce analytics and growth trends",
  },
];

export interface SolutionFinderProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  solutions?: SolutionItem[];
}

// The fixed-height deck needs a wide, tall screen and motion allowed.
const PIN_QUERY =
  "(min-width: 1180px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";

function subscribeToPinQuery(onChange: () => void) {
  const query = window.matchMedia(PIN_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function SolutionCard({
  solution,
  index,
  pinned = false,
}: {
  solution: SolutionItem;
  index: number;
  pinned?: boolean;
}) {
  return (
    <article
      className={`grid h-full rounded-[24px] sm:rounded-[30px] bg-white border border-[#EAE8E3] shadow-[0_-8px_30px_rgba(0,46,64,0.08)] ${
        pinned ? "overflow-hidden grid-cols-[1.7fr_1fr] grid-rows-[minmax(0,1fr)]" : "max-md:grid-rows-[auto_1fr] md:grid-cols-[1.35fr_1fr] max-[375px]:[--card-padding:1rem] max-[375px]:[--card-image-height:162px]"
      }`}
    >
      <div
        className={`flex flex-col ${pinned ? "justify-center px-10 py-3" : "p-6 sm:p-9 md:justify-center motion-safe:max-sm:p-[var(--card-padding,1.25rem)] motion-safe:sm:max-md:p-7"}`}
      >
        <p className="font-geist-mono text-xs sm:text-sm font-semibold tracking-wider text-brand-orange uppercase">
          {String(index + 1).padStart(2, "0")} · {solution.kicker}
        </p>
        <h3 className="mt-2 font-sora text-[22px] max-[375px]:text-xl sm:text-[28px] font-normal tracking-[-0.03em] leading-[1.18] text-[#254F5F]">
          {solution.title}
        </h3>
        <p className="mt-2 font-sans text-sm sm:text-base leading-[1.4] text-[#62737A]">
          {solution.description}
        </p>
        {solution.intro && (
          <p className="mt-2 font-sans text-sm leading-[1.45] text-[#62737A]">{solution.intro}</p>
        )}

        <ul
          className={`grid gap-x-5 gap-y-2 ${pinned ? "mt-3 grid-cols-2" : "mt-4 xl:grid-cols-2"}`}
        >
          {solution.points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-px w-[18px] h-[18px] rounded-full bg-[#FFF0E5] text-brand-orange flex items-center justify-center shrink-0"
              >
                <Check className="w-3 h-3" strokeWidth={2.5} />
              </span>
              <span className="font-sans text-sm leading-snug text-[#374B54]">{point}</span>
            </li>
          ))}
        </ul>

        {solution.outcome && (
          <p className="hidden md:block mt-3 rounded-xl bg-[#FFF4EB] border border-[#FCE1CB] px-4 py-2.5 font-sans text-sm leading-snug text-[#374B54]">
            <span className="font-semibold text-brand-orange">Outcome: </span>
            {solution.outcome}
          </p>
        )}
      </div>

      <div
        className={`relative overflow-hidden bg-[#E9EEF0] ${pinned ? "m-3 rounded-[20px]" : "h-36 sm:h-64 md:h-auto motion-safe:max-sm:h-[var(--card-image-height,186px)] motion-safe:sm:max-md:h-[250px] order-first md:order-last rounded-t-[23px] sm:rounded-t-[29px] md:rounded-tl-none md:rounded-br-[29px]"}`}
      >
        <Image
          src={solution.imageSrc}
          alt={solution.imageAlt}
          fill
          sizes="(max-width: 767px) 90vw, 45vw"
          className="object-cover object-center"
        />
      </div>
    </article>
  );
}

// Offset between stacked cards, so earlier edges stay visible
const STACK_GAP = 14;

function DeckCard({
  solution,
  index,
  total,
  progress,
}: {
  solution: SolutionItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Each card after the first slides up during its own slice of the scroll.
  // Only 90% of the scroll is used, so the last card rests before the section unpins.
  const step = 0.9 / Math.max(total - 1, 1);
  const y = useTransform(
    progress,
    [(index - 1) * step, index * step],
    index === 0 ? ["0%", "0%"] : ["125%", "0%"],
  );
  // Covered cards sit back a little, so the stack reads as depth
  const covered = total - 1 - index;
  const scale = useTransform(
    progress,
    [index * step, Math.max(total - 1, index + 1) * step],
    [1, 1 - covered * 0.018],
  );

  return (
    <motion.li
      style={{
        y,
        scale,
        transformOrigin: "50% 0%",
        top: index * STACK_GAP,
        height: `calc(100% - ${(total - 1) * STACK_GAP}px)`,
      }}
      className="absolute inset-x-0"
    >
      <SolutionCard solution={solution} index={index} pinned />
    </motion.li>
  );
}

function PinnedDeck({
  header,
  solutions,
}: {
  header: React.ReactNode;
  solutions: SolutionItem[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 72px", "end end"],
  });

  return (
    // The tall track provides the scroll distance while its child stays pinned
    <div ref={trackRef} style={{ height: `${100 + (solutions.length - 1) * 60}vh` }}>
      <div className="sticky top-[72px] h-[calc(100vh-72px)] flex flex-col justify-center overflow-hidden px-[5%] pt-[clamp(28px,6vh,72px)] pb-[clamp(20px,4vh,48px)]">
        {header}
        {/* Clipped at its bottom edge so waiting cards never show below the deck */}
        <ol className="relative mt-[clamp(20px,3.5vh,40px)] flex-1 min-h-0 max-h-[580px] w-full max-w-[1160px] mx-auto [clip-path:inset(-48px_-48px_0_-48px_round_0_0_30px_30px)]">
          {solutions.map((solution, index) => (
            <DeckCard
              key={solution.title}
              solution={solution}
              index={index}
              total={solutions.length}
              progress={scrollYProgress}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function SolutionFinder({
  eyebrow = "OUR APPROACH",
  title = "From Your Business Priorities to\nEveryday Performance",
  description = "Six steps, from understanding your business to improving performance cycle after cycle.",
  solutions = defaultSolutions,
}: SolutionFinderProps) {
  const flowDeckRef = useRef<HTMLOListElement>(null);
  const pinned = useSyncExternalStore(
    subscribeToPinQuery,
    () => window.matchMedia(PIN_QUERY).matches,
    () => false,
  );

  useEffect(() => {
    const deck = flowDeckRef.current;
    if (!deck) return;

    // Let tall cards scroll into view before they stick behind the next card.
    const observer = new ResizeObserver((entries) => {
      for (const { target, borderBoxSize } of entries) {
        const card = target as HTMLElement;
        const height = borderBoxSize?.[0]?.blockSize ?? card.offsetHeight;
        card.style.setProperty("--stack-card-height", `${height}px`);
      }
    });
    for (const card of deck.children) observer.observe(card, { box: "border-box" });
    return () => observer.disconnect();
  }, [pinned, solutions]);

  const header = (
    <div className="flex flex-col items-center text-center max-w-6xl mx-auto shrink-0">
      <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-sm font-semibold tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]" />
        {eyebrow}
      </p>

      <BlurText
        as="h2"
        // One line when pinned, to leave more height for the cards
        text={pinned ? title.replace("\n", " ") : title}
        delay={20}
        className="mt-2 text-[#254F5F] text-[28px] sm:text-4xl lg:text-[36px] [@media(min-height:860px)]:lg:text-[44px] font-normal tracking-[-0.035em] leading-[1.12] font-sora"
      />

      <p className="mt-2 text-[#62737A] font-sora text-sm sm:text-base leading-[1.35]">
        {description}
      </p>
    </div>
  );

  return (
    // No overflow-hidden here: it would stop the pinned view from sticking
    <section className="w-full bg-[#F7F6F3]" id="solution-finder">
      {pinned ? (
        <PinnedDeck header={header} solutions={solutions} />
      ) : (
        <div className="py-16 sm:py-20 px-[5%]">
          {header}
          <ol
            ref={flowDeckRef}
            className="isolate mt-10 grid auto-rows-fr gap-6 sm:gap-8 motion-safe:max-lg:gap-12 w-full max-w-[1080px] mx-auto [--stack-nav:68px] sm:[--stack-nav:72px]"
          >
            {solutions.map((solution, index) => (
              <li
                key={solution.title}
                className="motion-safe:max-lg:sticky max-[375px]:[--stack-card-inset:4px]"
                style={{
                  top: `min(calc(var(--stack-nav) + 8px + ${index} * var(--stack-card-inset, 6px)), calc(100svh - var(--stack-card-height, 0px) - 16px - ${solutions.length - 1 - index} * var(--stack-card-inset, 6px)))`,
                }}
              >
                <SolutionCard solution={solution} index={index} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
