"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const PENDING_COLOR = "#D3D8DA";

const tones = {
  body: { color: "#62737A", className: "motion-reduce:!text-[#62737A]" },
  highlight: { color: "#254F5F", className: "motion-reduce:!text-[#254F5F]" },
  brand: { color: "#F8780C", className: "font-semibold motion-reduce:!text-[#F8780C]" },
};

type Tone = keyof typeof tones;
type Segment = [text: string, tone?: Tone];

const paragraphs: Segment[][] = [
  [
    ["At HRT Consulting", "brand"],
    [", we partner with organizations to turn business priorities into impactful people strategies that drive long-term growth. Combining deep "],
    ["HR expertise, strategic consulting and technology-driven solutions", "highlight"],
    [", we help businesses strengthen their people practices, improve organizational effectiveness and build high-performing workplaces."],
  ],
  [
    ["Our expertise spans "],
    ["Talent Acquisition, Talent Management, Compensation & Benefits, HR Strategy, HR Business Partnering, HR Operations and Performance Management", "highlight"],
    [", enabling us to support organizations across every stage of their people journey."],
  ],
  [
    ["Through our conversations with CEOs and CHROs, we identified a recurring challenge — translating "],
    ["Performance Management priorities into meaningful, measurable action", "highlight"],
    [". This inspired us to go beyond traditional consulting and build "],
    ["Claripa, an AI-powered Performance Management platform", "highlight"],
    [" that connects organizational goals with everyday employee contributions, bringing greater clarity, alignment, accountability and visibility to performance."],
  ],
];

// Words and the spaces between them, numbered in reading order across all paragraphs
let wordCount = 0;
const content = paragraphs.map((segments) =>
  segments.flatMap(([text, tone = "body"]) =>
    text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((value) => ({ value, tone, index: value.trim() ? wordCount++ : -1 }))
  )
);

// How many words are mid-transition at once; higher gives a softer leading edge
const FADE_WORDS = 8;

function Word({ value, tone, index, progress }: {
  value: string;
  tone: Tone;
  index: number;
  progress: MotionValue<number>;
}) {
  const span = wordCount + FADE_WORDS;
  const color = useTransform(
    progress,
    [index / span, (index + FADE_WORDS) / span],
    [PENDING_COLOR, tones[tone].color]
  );

  return (
    <motion.span style={{ color }} className={tones[tone].className}>
      {value}
    </motion.span>
  );
}

export default function AboutStory() {
  const ref = useRef<HTMLDivElement>(null);
  // Starts as the text enters the screen and finishes while its end is still comfortably in view
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });

  return (
    <section className="px-[5%] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-28">
      <div
        ref={ref}
        className="space-y-7 sm:space-y-10 lg:space-y-14 font-sora text-xl sm:text-3xl lg:text-4xl xl:text-[44px] font-normal tracking-[-0.02em] leading-[1.35]"
      >
        {content.map((tokens, paragraph) => (
          <p key={paragraph}>
            {tokens.map((token, i) =>
              token.index < 0 ? (
                token.value
              ) : (
                <Word key={i} {...token} progress={scrollYProgress} />
              )
            )}
          </p>
        ))}
      </div>
    </section>
  );
}
