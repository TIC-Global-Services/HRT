"use client";

import { Fragment, useState, useEffect } from "react";
import Image from "next/image";
import { motion, MotionConfig, type Variants } from "motion/react";

const SLIDE_DURATION = 10000;

const heroContent = [
  {
    title: "Born from Real Insights.\nBuilt to Simplify Performance.",
    desc: "Claripa is born from years of consulting experience and real-world insights into how organizations operate. Performance Management is one of the most critical yet complex aspects of an organization. We built Claripa to bring structure, clarity and simplicity to this complexity—making performance management more seamless, meaningful and aligned with organizational goals.",
  },
  {
    title: "Your strategy is clear.\n Is everyday work moving it forward?",
    desc: "Claripa helps your managers connect goals to daily work, spot performance gaps early, and coach all year, not only at review time.",
  },
  {
    title: "Goals get set in April.\n By mid – year do you know where they stand?",
    desc: "Most organisations have a strategy and an appraisal cycle. What goes missing is the link in between. Goals drift, managers find out about problems at year-end, and employees see performance management as an HR form to fill in. Claripa closes that gap with a clear performance blueprint and a simple platform your managers will actually use.",
  },
];

const titleVariants: Variants = {
  hide: { transition: { staggerChildren: 0 } },
  show: { transition: { delayChildren: 0.2, staggerChildren: 0.06 } },
};

const wordVariants: Variants = {
  hide: { opacity: 0, y: 24, filter: "blur(10px)", transition: { duration: 0.25 } },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" } },
};

const descVariants: Variants = {
  hide: { opacity: 0, y: 16, transition: { duration: 0.25 } },
  show: { opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.6, ease: "easeOut" } },
};

function AnimatedWords({ text }: { text: string }) {
  return text.split("\n").map((line) => (
    <span key={line} className="block">
      {line.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <motion.span variants={wordVariants} className="inline-block">
            {word}
          </motion.span>
        </Fragment>
      ))}
    </span>
  ));
}

export default function HomeHero() {
  const [active, setActive] = useState(0);

  // Restarts whenever the slide changes, so a manual pick gets the full duration.
  useEffect(() => {
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % heroContent.length),
      SLIDE_DURATION
    );
    return () => window.clearTimeout(timer);
  }, [active]);

  return (
    <MotionConfig reducedMotion="user">
      <section className=" py-10 sm:py-14">
        <Image
          src="/home-hero-people-new.webp"
          alt="Business professionals standing, walking and talking in small groups"
          width={2000}
          height={685}
          preload
          sizes="(max-width: 1100px) 100vw, 1100px"
          className="w-full max-w-[1100px] h-auto mx-auto px-4 animate-in fade-in zoom-in-95 slide-in-from-bottom-8 duration-1000 ease-out motion-reduce:animate-none"
        />

        {/* Slides share one grid cell, so the height never jumps between them */}
        <div className="grid mt-4 sm:mt-6 px-6">
          {heroContent.map((slide, index) => {
            const Title = index === 0 ? "h1" : "h2";
            const isActive = index === active;

            return (
              <motion.div
                key={slide.title}
                aria-hidden={!isActive}
                initial="hide"
                animate={isActive ? "show" : "hide"}
                className={`[grid-area:1/1] flex flex-col items-center text-center ${
                  isActive ? "" : "pointer-events-none"
                }`}
              >
                <Title className="max-w-5xl text-balance text-[#2F4D5C] font-sora text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.035em] leading-[1.08]">
                  <motion.span variants={titleVariants} className="block">
                    <AnimatedWords text={slide.title} />
                  </motion.span>
                </Title>
                <motion.p
                  variants={descVariants}
                  className="mt-3 max-w-4xl text-balance text-[#62737A] text-sm sm:text-base font-normal font-sora leading-[1.35]"
                >
                  {slide.desc}
                </motion.p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {heroContent.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === active}
              className="py-2 cursor-pointer"
            >
              <span className="block h-[3px] w-14 overflow-hidden rounded-full bg-[#B4BABD]">
                {index === active && (
                  // Fills over the slide duration, showing when the text will change
                  <motion.span
                    className="block h-full origin-left bg-brand-orange"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
