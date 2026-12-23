"use client";

import { useEffect, useRef } from "react";
import DemoButton from "@/components/shared/DemoButton";
import { mountChessHero } from "./chess-hero/engine";
import "./chess-hero/chess-hero.css";

// Example goals: the king and three teams. The six people show their role only.
const GOALS = [
  ["Business priority", "Grow in two new markets this year"],
  ["Sales", "Open 40 new accounts"],
  ["Product", "Launch local onboarding"],
  ["People", "Hire the regional team"],
  ["Partner lead"],
  ["Account lead"],
  ["Designer"],
  ["Engineer"],
  ["Recruiter"],
  ["Enablement"],
];

function HeroCta() {
  return (
    <div className="cta">
      <DemoButton className="px-8 py-3.5 text-sm" />
    </div>
  );
}

export default function ChessHero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return mountChessHero(rootRef.current);
  }, []);

  return (
    <div ref={rootRef} className="chess-hero">
      <section className="hero" aria-label="Claripa">
        <div className="stage">
          <canvas aria-hidden="true" />
          {/* Shown only when the browser cannot draw the 3D scene */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="poster" alt="" src="/home/hero-chess-poster.webp" />

          <div className="ui">
            <div className="beat a">
              <div>
                <h1>
                  <span>Born from Real Insights.</span> <span>Built to Simplify Performance.</span>
                </h1>
                <p>
                  Performance Management is one of the most critical yet complex aspects of an
                  organization. We built Claripa to bring structure, clarity and simplicity to this
                  complexity.
                </p>
                <HeroCta />
              </div>
            </div>

            <div className="beat b">
              <div>
                <h2 className="big">
                  <span>Have a Strategy.</span> <span>Have Goals.</span>
                </h2>
              </div>
            </div>

            <div className="beat c">
              <div>
                <h2>But Do You Have a Performance Management Blueprint?</h2>
                <p>
                  Build a structured approach to align business priorities, employee goals,
                  accountability and performance.
                </p>
              </div>
            </div>

            <div className="beat d">
              <div>
                <h2>Make Your Next Move.</h2>
                <p>
                  See how Claripa helps your organisation align goals, track performance, and turn
                  workforce information into actionable insights.
                </p>
                <HeroCta />
              </div>
            </div>

            {GOALS.map(([owner, goal], index) => (
              <div key={owner} className={index === 0 ? "tag priority" : goal ? "tag team" : "tag person"} aria-hidden="true">
                <b>
                  {goal ? <small>{owner}</small> : owner}
                  {goal}
                </b>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
