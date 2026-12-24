"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Handshake, ShieldCheck, Target, TrendingUp, type LucideIcon } from "lucide-react";
import { motion, MotionConfig, type Variants } from "motion/react";
import FlutedGlassBackground from "@/components/shared/FlutedGlassBackground";
import FlutedHover from "@/components/shared/FlutedHover";
import SectionEyebrow from "@/components/shared/SectionEyebrow";
import BlurText from "@/components/ui/BlurText";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 36 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const riseGroup: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12 } },
};

const tileGroup: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08 } },
};

const tile: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.6 } },
};

/** Photos settle back from a slight zoom once their tile appears */
const photo: Variants = {
  hidden: { scale: 1.18 },
  shown: { scale: 1, transition: { duration: 1.3, ease: EASE } },
};

function ValueTile({
  title,
  icon: Icon,
  className,
  children,
}: {
  title: string;
  icon: LucideIcon;
  className: string;
  children: ReactNode;
}) {
  return (
    <motion.article
      variants={tile}
      className={`group relative flex min-h-[47vw] flex-col justify-between gap-5 overflow-hidden bg-white px-4 py-[18px] sm:p-6 lg:aspect-[1/1.02] lg:min-h-0 xl:p-[2vw] ${className}`}
    >
      <FlutedHover count={7} radius={230} />
      <Icon
        aria-hidden="true"
        strokeWidth={1.5}
        className="relative size-[30px] text-brand-orange transition duration-500 ease-out group-hover:-rotate-6 group-hover:scale-115 group-hover:text-[#002E40]"
      />
      <div className="relative transition-transform duration-500 ease-out motion-safe:lg:group-hover:-translate-y-1.5">
        <h4 className="font-sora text-xl font-normal tracking-[-0.03em] text-[#002E40] lg:text-[clamp(20px,1.9vw,36px)]">
          {title}
        </h4>
        <p className="mt-2 font-sora text-sm leading-[1.45] text-[#556A74] transition-colors duration-300 group-hover:text-[#002E40] lg:text-[clamp(14px,1.02vw,19px)] lg:leading-normal">
          {children}
        </p>
      </div>
    </motion.article>
  );
}

/** `focus` keeps the people in view, as the square crops the sides of the photo */
function PictureTile({ name, focus, className }: { name: string; focus: string; className: string }) {
  return (
    <motion.div
      aria-hidden="true"
      variants={tile}
      className={`group relative min-h-[47vw] overflow-hidden bg-[#E2E9EB] lg:aspect-[1/1.02] lg:min-h-0 ${className}`}
    >
      <motion.div variants={photo} className="absolute inset-0">
        <Image
          src={`/about-us/values/${name}.png`}
          alt=""
          fill
          // The photo is wider than its square, so it is drawn about one and a half times as wide
          sizes="(max-width: 1024px) 85vw, 36vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          style={{ objectPosition: `${focus} 50%` }}
        />
      </motion.div>
    </motion.div>
  );
}

/** Chessboard of values: words on one square, a picture on the next */
function ValuesBoard() {
  return (
    <motion.div
      variants={tileGroup}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      className="mt-8 grid grid-cols-2 overflow-hidden rounded-[28px] bg-white lg:mt-[clamp(32px,4vw,60px)] lg:grid-cols-4"
    >
      {/* Two columns need a different order from four to keep the board alternating */}
      <ValueTile title="Practicality" icon={Target} className="order-1 lg:order-none">
        We offer actionable advice that supports real business decisions and fits everyday
        operating environments.
      </ValueTile>

      <PictureTile name="practicality" focus="40%" className="order-2 lg:order-none" />

      <ValueTile title="Integrity" icon={ShieldCheck} className="order-4 lg:order-none">
        We believe in honest guidance, transparent communication and respect for every stakeholder.
      </ValueTile>

      <PictureTile name="integrity" focus="77%" className="order-3 lg:order-none" />

      <PictureTile name="partnership" focus="40%" className="order-6 lg:order-none" />

      <ValueTile title="Partnership" icon={Handshake} className="order-5 lg:order-none">
        We work closely with leaders and teams, building strong relationships and achieving shared
        goals.
      </ValueTile>

      <PictureTile name="progress" focus="30%" className="order-7 lg:order-none" />

      <ValueTile title="Progress" icon={TrendingUp} className="order-8 lg:order-none">
        We drive continuous improvement, helping organizations strengthen capabilities and create
        lasting impact.
      </ValueTile>
    </motion.div>
  );
}

const headingClass =
  "text-[#002E40] font-sora text-[30px] sm:text-4xl lg:text-[clamp(38px,3.2vw,62px)] font-normal tracking-[-0.035em] leading-[1.12]";
const cardClass =
  "relative flex flex-col justify-between gap-9 overflow-hidden rounded-[28px] p-6 sm:p-8 xl:p-[2.6vw]";
const cardLabelClass = "relative font-geist-mono text-[15px] font-semibold uppercase leading-[1.3]";
const cardTextClass = "relative font-sora text-[17px] leading-[1.42] lg:text-[clamp(17px,1.5vw,27px)]";

export default function MissionVision() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="mission-vision" aria-label="What drives us" className="px-[5%] pt-14 sm:pt-18 lg:pt-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <SectionEyebrow showDot className="mb-3">What drives us</SectionEyebrow>
          <BlurText as="h2" delay={40} text="The Next Evolution of HR is intelligence." className={headingClass} />
          <p className="mt-4 max-w-[46em] font-sora text-base leading-normal text-[#556A74] lg:text-[clamp(16px,1.25vw,21px)]">
            Claripa is an AI-powered workforce intelligence platform that transforms people data into
            meaningful insights, helping organisations understand performance, strengthen alignment,
            and make informed people decisions.
          </p>
        </div>

        <motion.div
          variants={riseGroup}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:mt-[clamp(32px,4vw,60px)] lg:grid-cols-[1.5fr_1fr] lg:grid-rows-2"
        >
          <motion.figure
            variants={rise}
            className="relative m-0 aspect-[1.5] overflow-hidden rounded-[28px] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:min-h-[clamp(320px,42vw,860px)]"
          >
            <Image
              src="/about/mission-team.webp"
              alt="Colleagues smiling and talking around a meeting table"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 54vw"
            />
          </motion.figure>

          <motion.article variants={rise} className={`${cardClass} bg-[#254F5F] text-white`}>
            <h3 className={`${cardLabelClass} text-[#FFB27A]`}>Our mission</h3>
            <p className={cardTextClass}>
              Our mission is to bridge the gap between performance priorities and meaningful action,
              helping organizations build a culture of continuous improvement, accountability and
              measurable growth.
            </p>
          </motion.article>

          <motion.article variants={rise} className={`${cardClass} border border-[#DFE3E3] bg-white text-[#1F4858]`}>
            {/* Live fluted gradient that leans toward the pointer, kept to the right of the text */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-70 [mask-image:linear-gradient(100deg,transparent_35%,black_90%)]"
            >
              <FlutedGlassBackground
                background="#ffffff"
                colorA="#FFC978"
                colorB="#FF6A2B"
                mobileSlitWidth={36}
                fallbackSrc="/hero-gradient-blinds.png"
              />
            </div>
            <h3 className={cardLabelClass}>Our vision</h3>
            <p className={cardTextClass}>
              At HRT Consulting, our vision is to shape high-performing workplaces through strategic
              HR thinking, innovative solutions and technology that empower people and drive
              sustainable business growth.
            </p>
          </motion.article>
        </motion.div>
      </section>

      <section aria-label="What guides us" className="px-[5%] pt-16 lg:pt-[clamp(64px,8vw,130px)]">
        <SectionEyebrow showDot className="mb-3">What guides us</SectionEyebrow>
        <BlurText as="h3" delay={40} text="Values that shape our work" className={headingClass} />
        <ValuesBoard />
      </section>
    </MotionConfig>
  );
}
