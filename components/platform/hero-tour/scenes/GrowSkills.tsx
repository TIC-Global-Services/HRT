"use client";

import { Check, Plus, Sprout } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ActionButton, Scene, AskPanel, Bubble, Panel, PanelTitle, Page } from "../ui";
import type { SceneProps } from "./types";

// Scores and role targets are out of 5.
const skills = [
  {
    id: "coaching",
    name: "Coaching others",
    score: 4.5,
    target: 3,
    note: "Well above what the role asks for, and not yet used. A strength worth developing.",
    action: "Add to the team lead track",
  },
  {
    id: "ownership",
    name: "Ownership",
    score: 4.2,
    target: 3.5,
    note: "A steady strength across the last three check-ins.",
    action: "Lead the next release",
  },
  {
    id: "communication",
    name: "Communication",
    score: 3.6,
    target: 3.5,
    note: "At the level the role needs.",
    action: "Present at the team demo",
  },
  {
    id: "planning",
    name: "Planning",
    score: 3.1,
    target: 3.5,
    note: "Slightly under the role target. Estimates often run short.",
    action: "Join the planning workshop",
  },
  {
    id: "technical",
    name: "Data skills",
    score: 2.8,
    target: 3.8,
    note: "The largest gap for this role, mostly in reading usage data.",
    action: "Take the data basics course",
  },
];

export default function GrowSkills({ state, dispatch, active }: SceneProps) {
  const [selected, setSelected] = useState("coaching");
  const skill = skills.find((item) => item.id === selected) ?? skills[0];
  const assigned = state.assigned.includes(skill.id);

  return (
    <Scene>
      <Page title="Behavioural assessment" note="Maya Menon, assessed in December">
        <Panel className="flex min-h-0 flex-1 flex-col">
          <PanelTitle
            icon={Sprout}
            aside={
              <span className="flex items-center gap-1.5 text-[11px] text-[#62737A] @2xl:text-xs">
                <span aria-hidden="true" className="h-3 w-0.5 bg-[#142938]" />
                Role target
              </span>
            }
          >
            Competencies
          </PanelTitle>
          <ul className="mt-2 flex min-h-0 flex-1 flex-col justify-around @2xl:mt-3">
            {skills.map((item, index) => {
              const gap = item.score < item.target - 0.2;
              const strength = item.score > item.target + 0.5;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={selected === item.id}
                    onClick={() => setSelected(item.id)}
                    className={cn(
                      "w-full cursor-pointer rounded-xl px-2 py-1 text-left transition-colors @2xl:px-4 @2xl:py-3",
                      selected === item.id ? "bg-[#F1F6F8]" : "hover:bg-[#F7F9FA]",
                    )}
                  >
                    <span className="mb-1.5 flex items-center justify-between gap-3 text-xs @2xl:text-[13px]">
                      <span className="font-medium">{item.name}</span>
                      <span className="flex items-center gap-2 text-[11px] text-[#62737A]">
                        {state.assigned.includes(item.id) && (
                          <Check className="size-3.5 text-[#3C8534]" strokeWidth={3} />
                        )}
                        {gap ? "Gap" : strength ? "Strength" : "On level"}
                        <span className="w-6 text-right font-medium text-[#142938]">
                          {item.score.toFixed(1)}
                        </span>
                      </span>
                    </span>
                    <span className="relative block h-2 rounded-full bg-[#E9EDEF]">
                      <span
                        className="block h-full origin-left rounded-full transition-transform duration-700 ease-out"
                        style={{
                          background: gap ? "#F8720C" : "#2F6478",
                          transform: `scaleX(${active ? item.score / 5 : 0.05})`,
                          transitionDelay: `${index * 70}ms`,
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 h-4 w-0.5 bg-[#142938]"
                        style={{ left: `${(item.target / 5) * 100}%` }}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>
      </Page>

      <AskPanel>
        <div aria-live="polite">
          <Bubble from="ai">{skill.note}</Bubble>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E3E8EA] p-3 @2xl:flex-col @2xl:items-start @2xl:p-4">
          <span className="text-xs font-medium leading-[1.35] @2xl:text-sm">{skill.action}</span>
          <ActionButton
            className={cn(assigned && "bg-[#3C8534] hover:bg-[#33722C]")}
            onClick={() => dispatch({ type: "assign", id: skill.id })}
          >
            {assigned ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
            {assigned ? "In the plan" : "Add to plan"}
          </ActionButton>
        </div>
        <div className="hidden border-t border-[#E9EDEF] pt-3 @2xl:block">
          <p className="text-xs font-semibold">Maya’s development plan</p>
          <ul className="mt-2 flex flex-col gap-2 text-xs leading-[1.4]">
            <li className="flex gap-2 text-[#62737A]">
              <Check className="mt-px size-3.5 shrink-0 text-[#3C8534]" strokeWidth={3} />
              Monthly session with a mentor
            </li>
            {skills
              .filter((item) => state.assigned.includes(item.id))
              .map((item) => (
                <li key={item.id} className="flex animate-sig-fade gap-2">
                  <Check className="mt-px size-3.5 shrink-0 text-[#3C8534]" strokeWidth={3} />
                  {item.action}
                </li>
              ))}
          </ul>
        </div>
      </AskPanel>
    </Scene>
  );
}
