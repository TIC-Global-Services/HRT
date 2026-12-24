"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

export interface CircularGalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

const STEP_DEG = 30; // angle between neighbouring cards on the ring
const SLOTS = 360 / STEP_DEG;
const END_CARD_OPACITY = 0.4; // the outermost card on each side
const CARDS_PER_SECOND = 0.22; // auto-scroll speed
const EASE_MS = 120;

export default function CircularGallery({ items }: { items: CircularGalleryItem[] }) {
  const ringRef = useRef<HTMLUListElement>(null);
  // Position is measured in cards. The ring eases from `position` to `target`.
  const position = useRef(0);
  const target = useRef(0);
  const dragX = useRef<number | null>(null);
  const hovered = useRef(false);
  const focused = useRef(false);
  const [dragging, setDragging] = useState(false);

  // Repeat the cards until they close the ring.
  const slots = Array.from({ length: SLOTS }, (_, slot) => items[slot % items.length]);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;

    const tick = (now: number) => {
      const elapsed = lastTime ? Math.min(now - lastTime, 100) : 0;
      lastTime = now;

      const paused =
        hovered.current || focused.current || dragX.current !== null || reducedMotion.matches;
      if (!paused) target.current += (elapsed / 1000) * CARDS_PER_SECOND;
      position.current += (target.current - position.current) * (1 - Math.exp(-elapsed / EASE_MS));

      ring.style.transform = `translateZ(calc(-1 * var(--radius))) rotateY(${-position.current * STEP_DEG}deg)`;
      Array.from(ring.children as HTMLCollectionOf<HTMLElement>).forEach((card, slot) => {
        const offset = (((slot - position.current) % SLOTS) + SLOTS) % SLOTS;
        const distance = Math.min(offset, SLOTS - offset);
        // Front card and its neighbours stay solid; the ones beyond fade out.
        const fade = Math.max(0, distance - 1) * (1 - END_CARD_OPACITY);
        card.style.opacity = String(Math.max(0, 1 - fade));
      });

      frame = requestAnimationFrame(tick);
    };

    // Animate only while the gallery is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(ring);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragX.current = event.clientX;
    target.current = position.current;
    setDragging(true);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (dragX.current === null) return;
    const cardWidth = (ringRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 300;
    target.current += (dragX.current - event.clientX) / cardWidth;
    dragX.current = event.clientX;
  };

  const endDrag = () => {
    dragX.current = null;
    setDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") target.current = Math.round(target.current) - 1;
    else if (event.key === "ArrowRight") target.current = Math.round(target.current) + 1;
    else return;
    event.preventDefault();
  };

  return (
    <div
      role="region"
      aria-label="Why Claripa"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocus={(event) => (focused.current = event.target.matches(":focus-visible"))}
      onBlur={() => (focused.current = false)}
      onPointerEnter={(event) => (hovered.current = event.pointerType === "mouse")}
      onPointerLeave={() => (hovered.current = false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={cn(
        "relative h-[390px] w-full touch-pan-y select-none [--card-h:350px] [--card-w:260px] [--radius:546px] [perspective:1800px] sm:h-[440px] sm:[--card-h:400px] sm:[--card-w:300px] sm:[--radius:630px] lg:h-[490px] lg:[--card-h:450px] lg:[--card-w:333px] lg:[--radius:700px]",
        dragging ? "cursor-grabbing" : "cursor-grab"
      )}
    >
      <ul ref={ringRef} className="relative h-full w-full [transform-style:preserve-3d]">
            {slots.map((item, slot) => (
              <li
                key={slot}
                aria-hidden={slot >= items.length}
                className="absolute left-1/2 top-1/2 ml-[calc(var(--card-w)/-2)] mt-[calc(var(--card-h)/-2)] h-[var(--card-h)] w-[var(--card-w)] overflow-hidden rounded-3xl bg-[#102f3a] [backface-visibility:hidden]"
                style={{ transform: `rotateY(${slot * STEP_DEG}deg) translateZ(var(--radius, 620px))` }}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  draggable={false}
                  sizes="(max-width: 1023px) 540px, 680px"
                  className="pointer-events-none object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b252e] from-20% via-[#0b252e]/70 via-40% to-transparent to-65%" />
                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                  {/* <span aria-hidden="true" className="mb-3 block h-0.5 w-5 rounded-full bg-brand-orange" /> */}
                  <h3 className="font-sora text-lg font-medium leading-[1.2] tracking-[-0.025em] text-white lg:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[13px] leading-[1.45] text-white/90 lg:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
      </ul>
    </div>
  );
}
