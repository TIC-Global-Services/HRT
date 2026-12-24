"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import DemoButton from "@/components/shared/DemoButton";
import FlutedGlassBackground from "@/components/shared/FlutedGlassBackground";
import BlurText from "@/components/ui/BlurText";
import { BreadcrumbBadge } from "@/components/ui/Breadcrumb";
import { cn } from "@/lib/utils";
import { steps } from "./hero-tour/steps";
import { initialState, tourReducer, type Role } from "./hero-tour/story";
import { Avatar, person, type PersonId } from "./hero-tour/ui";

const LAST = steps.length; // position 0 is the opening, 1..LAST are the steps
const SCROLL_PER_STEP = 50; // page scroll per step, in svh

const roleViewer: Record<Role, PersonId> = { CEO: "Vikram", Manager: "Reena", Employee: "Maya", HR: "Farah" };

// The old page fades out first, then the new one fades in.
const fadeIn = "opacity-100 transition-opacity delay-150 duration-300 ease-out";
const fadeOut = "invisible opacity-0 transition-[opacity,visibility] duration-150 ease-in";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (value: number, from: number, to: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

export default function PlatformHero() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [step, setStep] = useState(0);
  const [state, dispatch] = useReducer(tourReducer, initialState);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const board = boardRef.current;
    const opening = openingRef.current;
    if (!track || !stage || !board || !opening) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let start = { x: 0, y: 0, scale: 1 };
    let position = -1; // unknown until measured
    let frame = 0;
    let lastTime = 0;

    const target = () => {
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const distance = track.offsetHeight - stage.offsetHeight;
      const p = clamp((top - track.getBoundingClientRect().top) / distance) * LAST;
      return reducedMotion.matches ? Math.round(p) : p;
    };

    const measure = () => {
      const wide = stage.clientWidth >= 1024;
      if (wide) {
        stage.style.removeProperty("--board-top");
      } else {
        const captions = captionRefs.current.map((caption) => caption?.offsetHeight ?? 0);
        stage.style.setProperty("--board-top", `${Math.max(...captions) + 28}px`);
      }
      // The dashboard keeps the height its content needs and scales down on short viewports.
      const needed = board.offsetWidth >= 672 ? 640 : stage.clientHeight < 652 ? 460 : 500;
      stage.style.setProperty("--fit", String(Math.min(1, board.offsetHeight / needed)));
      start = {
        x: stage.clientWidth / 2 - (board.offsetLeft + board.offsetWidth / 2),
        y: opening.offsetTop + opening.offsetHeight + (wide ? 44 : 30) - board.offsetTop,
        scale: wide ? 1.12 : 0.92,
      };
    };

    const render = () => {
      const p = position;

      // The tilted dashboard turns to face the visitor, then stays where it is.
      const t = smooth(p, 0.08, 0.8);
      board.style.transform =
        t === 1
          ? "none"
          : `translate(${start.x * (1 - t)}px, ${start.y * (1 - t)}px) rotateX(${22 * (1 - t)}deg) scale(${mix(start.scale, 1, t)})`;
      board.style.opacity = "1";

      const leave = 1 - smooth(p, 0.04, 0.36);
      opening.style.opacity = String(leave);
      opening.style.transform = `translateY(${-60 * (1 - leave)}px)`;
      opening.style.visibility = leave > 0 ? "visible" : "hidden";
      if (glassRef.current) {
        glassRef.current.style.opacity = String(leave);
        // Removing it from layout also pauses its WebGL loop, which only stops when off screen.
        glassRef.current.style.display = leave > 0 ? "" : "none";
      }
      if (tabsRef.current) {
        tabsRef.current.style.opacity = String(1 - leave);
        tabsRef.current.style.visibility = leave < 1 ? "visible" : "hidden";
      }
      setStep(Math.round(p));
    };

    const tick = (now: number) => {
      const goal = target();
      const elapsed = lastTime ? Math.min(now - lastTime, 250) : 16;
      lastTime = now;
      position += (goal - position) * (reducedMotion.matches ? 1 : 1 - Math.exp(-elapsed / 90));
      if (Math.abs(goal - position) < 0.0005) position = goal;
      render();
      frame = position === goal ? 0 : requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      if (frame || position < 0) return;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      measure();
      position = target();
      render();
    });
    resize.observe(stage);
    resize.observe(opening);
    captionRefs.current.forEach((caption) => caption && resize.observe(caption));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const distance = track.offsetHeight - stage.offsetHeight;
    window.scrollTo({
      top: window.scrollY + track.getBoundingClientRect().top - top + (index / LAST) * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, []);

  const current = Math.max(step, 1);
  const viewerId = current === LAST ? roleViewer[state.role] : steps[current - 1].who;
  const viewer = person(viewerId);

  return (
    // No overflow-hidden on this section: it would stop the stage from pinning.
    <section
      ref={trackRef}
      aria-label="Claripa platform tour"
      className="relative w-full"
      style={{ height: `calc(100svh + ${LAST * SCROLL_PER_STEP}svh)` }}
    >
      <div
        ref={stageRef}
        className="sticky top-[68px] h-[calc(100svh-68px)] min-h-[560px] overflow-clip bg-surface-warm [--board-top:212px] [perspective-origin:50%_40%] [perspective:1500px] sm:top-[72px] sm:h-[calc(100svh-72px)] lg:[--board-top:max(24px,calc((100svh-72px-660px)/2))]"
      >
        <div ref={glassRef} aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-center">
          <div className="relative -top-6 h-[550px] w-full max-w-[1400px] sm:-top-10 sm:h-[700px] lg:-top-14 lg:h-[900px]">
            <Image
              src="/hero-gradient-blinds.png"
              alt=""
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-contain object-top"
            />
            <div className="absolute inset-0">
              <FlutedGlassBackground />
            </div>
          </div>
        </div>

        {/* Opening */}
        <div ref={openingRef} className="absolute inset-x-0 top-0 z-10 flex flex-col items-center px-[5%] pt-8 text-center lg:pt-10">
          <BreadcrumbBadge
            label="THE FUTURE OF PEOPLE DECISIONS"
            dotColor="#F8720C"
            className="mb-4 shadow-xs hover:border-slate-300 md:mb-5"
          />
          <BlurText
            as="h1"
            delay={20}
            trigger="load"
            text="From Performance Data to People Intelligence"
            className="max-w-4xl text-balance font-sora text-[34px] font-normal leading-[1.08] tracking-[-0.035em] text-[#002E40] sm:text-5xl lg:text-6xl"
          />
          <BlurText
            as="p"
            delay={20}
            trigger="load"
            text="Claripa is an AI-powered workforce intelligence platform that transforms people data into actionable insights, helping organisations improve performance and make better people decisions."
            className="mt-4 max-w-3xl font-sora text-sm font-normal leading-[1.4] tracking-tight text-[#495B64] sm:text-base md:text-lg"
          />
          <div className="mt-5">
            <DemoButton />
          </div>
        </div>

        {/* One dashboard. Scrolling moves through its pages. */}
        <div
          ref={boardRef}
          className="absolute left-3 top-(--board-top) h-[calc(100%-var(--board-top)-68px)] w-[calc(100%-24px)] origin-top opacity-0 transition-opacity duration-500 sm:left-[5%] sm:max-h-[660px] sm:w-[90%] lg:h-[min(calc(100%-48px),660px)] lg:w-[calc(90%-clamp(270px,25vw,380px)-4vw)]"
        >
          <div className="flex h-[calc(100%/var(--fit,1))] w-[calc(100%/var(--fit,1))] origin-top-left scale-(--fit) flex-col rounded-[22px] bg-[#E0ECF2] p-2 text-[#142938] shadow-[0_30px_70px_-20px_rgba(20,56,70,0.35)] sm:rounded-[28px] sm:p-4">
            <div className="flex shrink-0 items-center gap-3 px-1.5 pb-2 max-sm:[@media(max-height:720px)]:hidden sm:pb-3.5">
              <span aria-hidden="true" className="hidden size-8 items-center justify-center rounded-lg bg-white text-[#254F5F] lg:flex">
                <Menu className="size-4" />
              </span>
              <Image
                src="/claripa_logo.png"
                alt=""
                width={200}
                height={200}
                className="h-6 w-20 object-cover sm:h-7 sm:w-24"
              />
              <span aria-hidden="true" className="hidden h-6 w-px bg-[#B7CAD3] sm:block" />
              <span className="hidden text-sm sm:block">Performance</span>
              <span className="rounded-full bg-white/70 px-2.5 py-1 text-[10px] text-[#62737A] sm:text-[11px]">Sample data</span>
              <span key={viewer.name} className="ml-auto flex animate-sig-fade items-center gap-3 text-right leading-tight">
                <span>
                  <span className="block text-[11px] font-medium sm:text-xs">{viewer.name}</span>
                  <span className="block text-[10px] text-[#62737A] sm:text-[11px]">{viewer.role}</span>
                </span>
                <Avatar id={viewerId} />
              </span>
            </div>

            <div className="flex min-h-0 flex-1 gap-3">
              <nav aria-label="Platform tour" className="relative hidden w-14 shrink-0 flex-col items-center gap-3 rounded-2xl bg-white py-3 lg:flex">
                {steps.map(({ name, title, icon: Icon }, index) => (
                  <button
                    key={name}
                    type="button"
                    aria-label={`${name}: ${title}`}
                    aria-current={step === index + 1 ? "step" : undefined}
                    onClick={() => goTo(index + 1)}
                    title={title}
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full text-[#62737A] transition-colors duration-300 hover:bg-[#EEF3F5] aria-[current=step]:bg-[#254F5F] aria-[current=step]:text-white"
                  >
                    <Icon className="size-[18px]" />
                  </button>
                ))}
              </nav>

              <div className="@container relative min-h-0 min-w-0 flex-1 overflow-clip rounded-xl sm:rounded-2xl">
                {steps.map(({ name, Scene }, index) => (
                  <div
                    key={name}
                    inert={step !== index + 1}
                    className={cn("absolute inset-0", current === index + 1 ? fadeIn : fadeOut)}
                  >
                    <Scene state={state} dispatch={dispatch} active={step === index + 1} onNext={() => goTo(index + 2)} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Step text */}
        {steps.map((item, index) => (
          <div
            key={item.name}
            ref={(node) => {
              captionRefs.current[index] = node;
            }}
            className={cn(
              step === index + 1 ? fadeIn : fadeOut,
              "absolute inset-x-[5%] top-4 z-10 lg:inset-y-0 lg:left-auto lg:flex lg:w-[clamp(270px,25vw,380px)] lg:flex-col lg:justify-center"
            )}
          >
            {item.problem && (
              <p className="mb-2 text-xs text-[#62737A] max-lg:[@media(max-height:720px)]:hidden sm:text-sm lg:mb-4 lg:text-base">
                <span
                  className={cn(
                    "bg-[linear-gradient(#F8720C,#F8720C)] bg-[position:0_55%] bg-no-repeat transition-[background-size] delay-300 duration-700",
                    step === index + 1 ? "bg-[length:100%_2px]" : "bg-[length:0%_2px]"
                  )}
                >
                  {item.problem}
                </span>
              </p>
            )}
            <h2 className="text-balance font-sora text-2xl font-normal leading-[1.1] tracking-[-0.035em] text-[#254F5F] sm:text-4xl lg:text-[clamp(30px,2.9vw,44px)]">
              {item.title}
            </h2>
            <p className="mt-2 font-sora text-[13px] leading-[1.4] text-[#62737A] sm:text-base lg:mt-4 lg:leading-[1.5]">{item.text}</p>
            <p className="mt-2 font-geist-mono text-xs font-medium text-[#C2500A] max-lg:[@media(max-height:720px)]:hidden lg:mt-6 lg:text-sm">
              {item.tryIt}
            </p>
            {index === LAST - 1 && (
              <div className="mt-6 hidden lg:block">
                <DemoButton />
              </div>
            )}
          </div>
        ))}

        {/* The dashboard sidebar becomes a tab bar on small screens */}
        <div
          ref={tabsRef}
          role="group"
          aria-label="Go to step"
          className="invisible absolute inset-x-3 bottom-2 z-10 flex justify-between rounded-2xl bg-white p-1 opacity-0 shadow-[0_8px_24px_-10px_rgba(20,56,70,0.35)] sm:inset-x-[5%] lg:hidden"
        >
          {steps.map(({ name, title, icon: Icon }, index) => (
            <button
              key={name}
              type="button"
              aria-label={`${name}: ${title}`}
              aria-current={step === index + 1 ? "step" : undefined}
              onClick={() => goTo(index + 1)}
              className="flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-xl text-[#62737A] transition-colors duration-300 aria-[current=step]:bg-[#254F5F] aria-[current=step]:text-white"
            >
              <Icon className="size-5" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
