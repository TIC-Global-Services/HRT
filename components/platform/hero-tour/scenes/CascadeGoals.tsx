"use client";

import { Link2, Network } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { scenarios } from "../story";
import { ActionButton, Avatar, Bar, Panel, PanelTitle, Scene, Page, person, type PersonId } from "../ui";
import type { SceneProps } from "./types";

// Positions are percentages of the tree area.
const nodes: { id: PersonId; x: number; y: number; parent?: PersonId }[] = [
  { id: "Vikram", x: 50, y: 14 },
  { id: "Reena", x: 34, y: 50, parent: "Vikram" },
  { id: "Rohan", x: 84, y: 50, parent: "Vikram" },
  { id: "Maya", x: 14, y: 86, parent: "Reena" },
  { id: "Kabir", x: 37, y: 86, parent: "Reena" },
  { id: "Leela", x: 60, y: 86, parent: "Reena" },
  { id: "Tara", x: 84, y: 86, parent: "Rohan" },
];
const byId = (id?: PersonId) => nodes.find((node) => node.id === id);

function pathTo(id: PersonId): PersonId[] {
  const parent = byId(id)?.parent;
  return parent ? [id, ...pathTo(parent)] : [id];
}

export default function CascadeGoals({ state, dispatch, active }: SceneProps) {
  const [selected, setSelected] = useState<PersonId>("Maya");
  const s = scenarios[state.scenario];
  const objective: Record<string, string> = {
    Vikram: state.goal,
    Reena: s.manager,
    Rohan: s.managerSales,
    Maya: s.maya,
    Kabir: s.kabir,
    Leela: state.leelaLinked ? "Write help pages for the new setup" : s.leela,
    Tara: s.tara,
  };
  const linked = (id: PersonId) => id !== "Leela" || state.leelaLinked;
  const trail = linked(selected) ? pathTo(selected) : [selected];
  const alignment = state.leelaLinked ? 100 : 83;

  return (
    <Scene>
      <Page title="Goals" note="Company goals and everything that supports them">
        <Panel className="flex min-h-0 flex-1 flex-col">
          <PanelTitle
            icon={Network}
            aside={
              <span className="flex w-32 items-center gap-2 text-[11px] text-[#62737A] @2xl:w-44 @2xl:text-xs">
                <Bar value={alignment} />
                <span className="whitespace-nowrap">{alignment}% aligned</span>
              </span>
            }
          >
            Goal alignment
          </PanelTitle>

          <div className="relative mt-2 min-h-0 flex-1">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              {nodes.map((node) => {
                const parent = byId(node.parent);
                if (!parent) return null;
                const mid = (node.y + parent.y) / 2;
                const lit = trail.includes(node.id) && trail.length > 1;
                return (
                  <path
                    key={node.id}
                    d={`M${parent.x} ${parent.y} C${parent.x} ${mid} ${node.x} ${mid} ${node.x} ${node.y}`}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    stroke={lit ? "#F8720C" : linked(node.id) ? "#B9CAD1" : "#CA351A"}
                    strokeWidth={lit ? 3 : 1.5}
                    strokeDasharray={lit ? "8 7" : linked(node.id) ? undefined : "3 6"}
                    className={cn(
                      "transition-[stroke] duration-300",
                      lit && active && "animate-sig-moving-line",
                    )}
                  />
                );
              })}
            </svg>
            {nodes.map((node) => {
              const p = person(node.id);
              const on = trail.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={selected === node.id}
                  onClick={() => setSelected(node.id)}
                  className={cn(
                    "absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1 rounded-xl border bg-white px-2 py-1.5 transition-[border-color,box-shadow] duration-300 hover:border-[#F8720C] @2xl:flex-row @2xl:gap-2 @2xl:px-3 @2xl:py-2",
                    on
                      ? "border-[#F8720C] shadow-[0_8px_20px_-10px_rgba(248,114,12,0.6)]"
                      : "border-[#DDE5E8]",
                    !linked(node.id) && "border-dashed border-[#CA351A]",
                  )}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  <Avatar id={node.id} className="size-7 text-[10px]" />
                  <span className="text-center leading-tight @2xl:text-left">
                    <span className="block text-[11px] font-medium @2xl:whitespace-nowrap @2xl:text-xs">
                      {p.name.split(" ")[0]}
                    </span>
                    <span className="hidden whitespace-nowrap text-[10px] text-[#62737A] @2xl:block">
                      {p.role}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Panel>
        <Panel>
          <div className="flex min-h-[52px] items-center gap-3">
            <div aria-live="polite" className="min-w-0 flex-1">
              <p className="text-xs font-medium @2xl:text-sm">{objective[selected]}</p>
              <p className="mt-1 text-[11px] leading-[1.4] text-[#62737A] @2xl:text-xs">
                {!linked(selected)
                  ? "This objective is not linked to any company goal."
                  : selected === "Vikram"
                    ? "Company goal. Every objective below supports it."
                    : `Supports “${state.goal}”.`}
              </p>
            </div>
            {!linked(selected) && (
              <ActionButton onClick={() => dispatch({ type: "linkLeela" })}>
                <Link2 className="size-3.5" />
                Link it
              </ActionButton>
            )}
          </div>
        </Panel>
      </Page>
    </Scene>
  );
}
