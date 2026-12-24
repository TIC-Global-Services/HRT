"use client";

import Image from "next/image";
import { motion, MotionConfig, type TargetAndTransition } from "motion/react";

// Size of the artwork the layers were cut from, with its empty margins removed
const CANVAS = { width: 2200, height: 1216 };

interface Layer {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Where the piece starts before settling into place */
  from: TargetAndTransition;
  delay: number;
  /** Looping motion once the piece has arrived */
  idle: string;
  imageClassName?: string;
}

// Listed back to front
const layers: Layer[] = [
  {
    name: "scribble", x: 1390, y: 646, width: 809, height: 529,
    from: { x: 90 }, delay: 0.55,
    idle: "motion-safe:animate-[collage-wave_7s_ease-in-out_infinite]",
    // The lines are near white, so darken them enough to read on the page background
    imageClassName: "brightness-[0.82]",
  },
  {
    name: "squares", x: 85, y: 701, width: 583, height: 345,
    from: { x: -90 }, delay: 0.45,
    idle: "motion-safe:animate-[collage-blink_4s_ease-in-out_infinite]",
  },
  {
    name: "fan", x: 506, y: 609, width: 1053, height: 607,
    from: { y: 80, scale: 0.92 }, delay: 0.1,
    idle: "motion-safe:animate-[collage-float_8s_ease-in-out_infinite]",
  },
  {
    name: "team", x: 0, y: 0, width: 1022, height: 756,
    from: { x: -70, y: -40, rotate: -4 }, delay: 0.2,
    idle: "motion-safe:animate-[collage-float_7s_ease-in-out_-2s_infinite]",
  },
  {
    name: "hands", x: 1097, y: 84, width: 736, height: 533,
    from: { x: 70, y: -40, rotate: 4 }, delay: 0.3,
    idle: "motion-safe:animate-[collage-float_9s_ease-in-out_-5s_infinite]",
  },
  {
    name: "runner", x: 1580, y: 178, width: 140, height: 183,
    from: { x: -160, y: 60 }, delay: 0.9,
    idle: "motion-safe:animate-[collage-hop_2.4s_ease-in-out_infinite]",
  },
];

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

export default function AboutHeroCollage() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        role="img"
        aria-label="Collage of colleagues applauding, joining hands and reviewing work together"
        // Capped by viewport height too, so the heading and description stay in view below it
        className="relative mx-auto w-full max-w-[max(320px,min(1040px,calc((100svh-500px)*1.81)))]"
        style={{ aspectRatio: `${CANVAS.width} / ${CANVAS.height}` }}
      >
        {layers.map((layer) => (
          <motion.div
            key={layer.name}
            className="absolute"
            style={{
              left: percent(layer.x, CANVAS.width),
              top: percent(layer.y, CANVAS.height),
              width: percent(layer.width, CANVAS.width),
            }}
            initial={{ opacity: 0, ...layer.from }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              duration: 1.2,
              bounce: 0.25,
              delay: layer.delay,
              opacity: { duration: 0.6, delay: layer.delay },
            }}
          >
            <div className={layer.idle}>
              <Image
                src={`/about/hero/${layer.name}.webp`}
                alt=""
                width={layer.width}
                height={layer.height}
                loading="eager"
                sizes={`(max-width: 1040px) ${Math.ceil((layer.width / CANVAS.width) * 100)}vw, ${Math.ceil((layer.width / CANVAS.width) * 1040)}px`}
                className={`h-auto w-full ${layer.imageClassName ?? ""}`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </MotionConfig>
  );
}
