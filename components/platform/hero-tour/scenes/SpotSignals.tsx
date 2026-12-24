"use client";

import { ArrowRight, BellRing, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { average, mayaObjectives, scenarios } from "../story";
import { ActionButton, Scene, Avatar, Panel, PanelTitle, Page, Status, person } from "../ui";
import type { SceneProps } from "./types";

const plan = [6, 14, 22, 30, 38, 46, 54, 62];
const actual = [6, 14, 21, 26, 27, 28, 28, 29];
const FLAG_WEEK = 5;

const px = (week: number) => 6 + ((week - 1) / 7) * 88;
const py = (value: number) => 94 - value * 1.35;
const line = (values: number[]) =>
  values.map((value, index) => `${index ? "L" : "M"}${px(index + 1)} ${py(value)}`).join(" ");

export default function SpotSignals({ state, active, onNext }: SceneProps) {
  const [week, setWeek] = useState(1);
  const touched = useRef(false);
  const late = week >= FLAG_WEEK;
  const s = scenarios[state.scenario];

  // Play the first weeks once on arrival; the visitor can take over at any time.
  useEffect(() => {
    if (!active || touched.current || week >= FLAG_WEEK) return;
    const timer = window.setTimeout(() => setWeek(week + 1), 520);
    return () => window.clearTimeout(timer);
  }, [active, week]);

  const team = [
    { id: "Maya" as const, value: average(mayaObjectives(state).map((o) => o.value)), late: false },
    { id: "Kabir" as const, value: actual[week - 1], late },
    { id: "Leela" as const, value: 58, late: false },
  ];

  return (
    <Scene>
      <Page title="Team performance" note="Progress from weekly check-ins">
        <Panel>
          <PanelTitle
            icon={Users}
            aside={<span className="text-[11px] text-[#62737A] @2xl:text-xs">Week {week} of 8</span>}
          >
            Team check-ins
          </PanelTitle>

          <ul className="mt-3 grid grid-cols-3 gap-2 @2xl:gap-3">
            {team.map((member) => (
              <li
                key={member.id}
                className={cn(
                  "flex flex-col items-start gap-1.5 rounded-xl border p-2 transition-[border-color,background-color] duration-500 @2xl:flex-row @2xl:items-center @2xl:gap-2.5 @2xl:p-3",
                  member.late ? "border-[#F8720C] bg-[#FFF8F2]" : "border-[#E3E8EA]",
                )}
              >
                <Avatar id={member.id} className="size-7 text-[10px]" />
                <span className="min-w-0 flex-1 text-[11px] font-medium @2xl:text-xs">
                  {person(member.id).name.split(" ")[0]}
                  <span className="ml-1.5 font-normal text-[#62737A]">{member.value}%</span>
                </span>
                <Status late={member.late} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="flex min-h-0 flex-1 flex-col">
          <div className="relative min-h-0 flex-1">
            <svg
              role="img"
              aria-label={`Kabir's progress in week ${week}: ${actual[week - 1]} percent, against a plan of ${plan[week - 1]} percent`}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              <defs>
                <clipPath id="signal-week">
                  <rect
                    x="0"
                    y="0"
                    width={px(week) + 0.6}
                    height="100"
                    className="transition-[width] duration-500"
                  />
                </clipPath>
              </defs>
              {[14, 38, 62].map((value) => (
                <line
                  key={value}
                  x1="6"
                  x2="94"
                  y1={py(value)}
                  y2={py(value)}
                  stroke="#E9EDEF"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <path
                d={line(plan)}
                fill="none"
                stroke="#9FB2BA"
                strokeWidth="2"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />
              <g clipPath="url(#signal-week)">
                <path
                  d={`${line(plan)} ${[...actual]
                    .reverse()
                    .map((v, i) => `L${px(8 - i)} ${py(v)}`)
                    .join(" ")}Z`}
                  fill={late ? "#CA351A" : "#2F6478"}
                  opacity="0.1"
                />
                <path
                  d={line(actual)}
                  fill="none"
                  stroke={late ? "#CA351A" : "#2F6478"}
                  strokeWidth="3"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  className="transition-[stroke] duration-500"
                />
              </g>
            </svg>
            <span
              aria-hidden="true"
              className={cn(
                "absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow transition-[left,top,background-color] duration-500",
                late ? "bg-[#CA351A]" : "bg-[#2F6478]",
              )}
              style={{ left: `${px(week)}%`, top: `${py(actual[week - 1])}%` }}
            />
            <span className="absolute left-[6%] top-0 text-[10px] text-[#62737A] @2xl:text-[11px]">
              Kabir’s progress against plan (dashed)
            </span>
          </div>

          <label className="mt-1 flex h-8 items-center px-[5%]">
            <span className="sr-only">Week</span>
            <input
              type="range"
              min={1}
              max={8}
              value={week}
              aria-valuetext={`Week ${week}`}
              onChange={(event) => {
                touched.current = true;
                setWeek(Number(event.target.value));
              }}
              style={{ "--at": `${((week - 1) / 7) * 100}%` } as React.CSSProperties}
              className="h-1.5 w-full cursor-grab appearance-none rounded-full bg-[linear-gradient(90deg,#F8720C_var(--at),#E1E7EA_var(--at))] active:cursor-grabbing [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#F8720C] [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#F8720C] [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(20,56,70,0.35)]"
            />
          </label>
        </Panel>
        <Panel className={cn("transition-colors duration-500", late && "bg-[#FFF1E6]")}>
          <div aria-live="polite" className="flex min-h-[64px] items-center gap-3 @2xl:min-h-[44px]">
            {late && <BellRing className="hidden size-5 shrink-0 text-[#C2500A] @2xl:block" />}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium @2xl:text-sm">
                {!late
                  ? "Every check-in is on plan"
                  : week === FLAG_WEEK
                    ? "Signal: Kabir has slowed down"
                    : `${week - FLAG_WEEK} ${week === 6 ? "week" : "weeks"} since the signal, and the gap is growing`}
              </p>
              <p className="mt-1 text-[11px] leading-[1.4] text-[#62737A] @2xl:text-xs">
                {late
                  ? `${s.slip} has not moved in two check-ins, and Kabir has raised the workload both times.`
                  : "Drag the week forward to see what changes."}
              </p>
            </div>
            {late && (
              <ActionButton onClick={onNext}>
                Prepare the 1:1
                <ArrowRight className="hidden size-3.5 @2xl:block" />
              </ActionButton>
            )}
          </div>
        </Panel>
      </Page>
    </Scene>
  );
}
