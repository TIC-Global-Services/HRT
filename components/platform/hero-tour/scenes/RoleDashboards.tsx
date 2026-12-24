"use client";

import { ChartNoAxesColumn, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { average, kabirProgress, mayaObjectives, type Role, type TourState } from "../story";
import { Scene, Avatar, Bar, Panel, PanelTitle, Pill, Ring, Page, Status, person } from "../ui";
import type { SceneProps } from "./types";

const roles: Role[] = ["CEO", "Manager", "Employee", "HR"];

function BarRow({
  label,
  value,
  late,
  onOpen,
}: {
  label: string;
  value: number;
  late?: boolean;
  onOpen?: () => void;
}) {
  const row = (
    <>
      <span className="w-24 shrink-0 text-left text-[11px] @2xl:w-28 @2xl:text-xs">{label}</span>
      <span className="min-w-0 flex-1">
        <Bar value={value} late={late} thick />
      </span>
      <span className="w-9 text-right text-[11px] font-medium @2xl:text-xs">{value}%</span>
      <ChevronRight aria-hidden="true" className={cn("size-3.5 text-[#C2500A]", !onOpen && "invisible")} />
    </>
  );
  const className = "flex w-full items-center gap-3 rounded-lg px-2 py-2 @2xl:py-3";
  return onOpen ? (
    <button
      type="button"
      onClick={onOpen}
      className={cn(className, "cursor-pointer bg-[#FFF8F2] hover:bg-[#FFEEDF]")}
    >
      {row}
    </button>
  ) : (
    <div className={className}>{row}</div>
  );
}

function TeamList({ state }: { state: TourState }) {
  const kabir = kabirProgress(state);
  const members = [
    {
      id: "Maya" as const,
      value: average(mayaObjectives(state).map((o) => o.value)),
      text: state.assigned.length
        ? "Growing, with a development plan in place."
        : "Steady progress on every objective.",
    },
    {
      id: "Kabir" as const,
      value: kabir,
      text:
        state.nextStep === null
          ? "Progress has stalled. A 1:1 is recommended."
          : "Moving again after the 1:1.",
    },
    {
      id: "Leela" as const,
      value: 58,
      text: state.leelaLinked
        ? "Work now supports the company goal."
        : "On plan. One objective is not linked yet.",
    },
  ];
  return (
    <ul className="flex flex-col">
      {members.map((member, index) => (
        <li
          key={member.id}
          className={cn("flex items-center gap-3 py-3 @2xl:py-4", index > 0 && "border-t border-[#EDF0F1]")}
        >
          <Avatar id={member.id} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-xs font-medium @2xl:text-[13px]">
                {person(member.id).name}
              </span>
              <span className="min-w-0 flex-1">
                <Bar value={member.value} late={member.value < 35} />
              </span>
              <span className="text-[11px] font-medium @2xl:text-xs">{member.value}%</span>
              <Status late={member.value < 35} />
            </div>
            <p className="mt-1.5 text-[11px] text-[#62737A] @2xl:text-xs">{member.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function CeoView({ state }: { state: TourState }) {
  const [level, setLevel] = useState(0);
  const team = average([average(mayaObjectives(state).map((o) => o.value)), kabirProgress(state), 58]);
  const crumbs = ["Organisation", "Product", "Reena’s team"].slice(0, level + 1);

  return (
    <>
      <nav
        aria-label="Report level"
        className="mt-2 flex flex-wrap items-center gap-1 text-[11px] @2xl:text-xs"
      >
        {crumbs.map((crumb, index) => (
          <span key={crumb} className="flex items-center gap-1">
            {index > 0 && <ChevronRight aria-hidden="true" className="size-3 text-[#62737A]" />}
            <button
              type="button"
              disabled={index === level}
              onClick={() => setLevel(index)}
              className="cursor-pointer py-1 text-[#C2500A] hover:underline disabled:cursor-default disabled:text-[#142938] disabled:no-underline"
            >
              {crumb}
            </button>
          </span>
        ))}
      </nav>
      <div key={level} className="mt-2 animate-sig-fade">
        {level === 0 && (
          <>
            <BarRow label="Product" value={average([team, 57, 61])} onOpen={() => setLevel(1)} />
            <BarRow label="Sales" value={69} />
            <BarRow label="Operations" value={83} />
            <BarRow label="Marketing" value={51} />
            <BarRow label="Admin" value={71} />
            <BarRow label="HR" value={64} />
          </>
        )}
        {level === 1 && (
          <>
            <BarRow label="Reena’s team" value={team} onOpen={() => setLevel(2)} />
            <BarRow label="Platform team" value={57} />
            <BarRow label="Data team" value={61} />
          </>
        )}
        {level === 2 && <TeamList state={state} />}
      </div>
    </>
  );
}

const cycle = [
  { stage: "Goal setting", values: [96, 91, 98, 88] },
  { stage: "Self-appraisal", values: [74, 68, 81, 59] },
  { stage: "Manager review", values: [52, 47, 66, 38] },
  { stage: "Final rating", values: [21, 15, 34, 12] },
];

function HrView() {
  const [stage, setStage] = useState(0);
  return (
    <>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {cycle.map((item, index) => (
          <Pill key={item.stage} active={stage === index} onClick={() => setStage(index)}>
            {item.stage}
          </Pill>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-5 @2xl:gap-8">
        <Ring value={average(cycle[stage].values)} className="size-20 @2xl:size-32" />
        <div className="min-w-0 flex-1">
          {["Sales", "Product", "Operations", "Marketing"].map((department, index) => (
            <BarRow key={department} label={department} value={cycle[stage].values[index]} />
          ))}
        </div>
      </div>
    </>
  );
}

function EmployeeView({ state }: { state: TourState }) {
  const objectives = mayaObjectives(state);
  return (
    <div className="mt-4 flex flex-col items-center gap-5 @2xl:flex-row @2xl:gap-8">
      <Ring value={average(objectives.map((o) => o.value))} className="size-24 @2xl:size-32" />
      <ul className="flex w-full min-w-0 flex-1 flex-col gap-4">
        {objectives.map((objective) => (
          <li key={objective.title}>
            <span className="mb-1.5 flex justify-between gap-3 text-xs">
              <span>{objective.title}</span>
              <span className="font-medium">{objective.value}%</span>
            </span>
            <Bar value={objective.value} />
          </li>
        ))}
        <li className="text-xs text-[#62737A]">Everything here supports “{state.goal}”.</li>
      </ul>
    </div>
  );
}

const titles: Record<Role, string> = {
  CEO: "Organisation progress",
  Manager: "Team performance",
  Employee: "My progress",
  HR: "Performance cycle",
};

const notes: Record<Role, string> = {
  CEO: "The whole organisation, down to skip-level employees",
  Manager: "Everyone who reports to Reena",
  Employee: "Maya’s own goals and progress",
  HR: "A 360° view of the performance cycle",
};

export default function RoleDashboards({ state, dispatch }: SceneProps) {
  const { role } = state;

  return (
    <Scene>
      <Page title="Analytics" note={notes[role]}>
        <Panel className="p-1.5 @2xl:p-2">
          <div className="grid grid-cols-4 gap-1" role="group" aria-label="View as">
            {roles.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={role === item}
                onClick={() => dispatch({ type: "role", role: item })}
                className={cn(
                  "cursor-pointer rounded-xl py-2 text-[11px] font-medium transition-colors @2xl:text-xs",
                  role === item ? "bg-[#254F5F] text-white" : "text-[#254F5F] hover:bg-[#EEF3F5]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </Panel>
        <Panel className="flex min-h-0 flex-1 flex-col">
          <PanelTitle icon={ChartNoAxesColumn}>{titles[role]}</PanelTitle>
          <div key={role} className="min-h-0 flex-1 animate-sig-fade">
            {role === "CEO" && <CeoView state={state} />}
            {role === "Manager" && <TeamList state={state} />}
            {role === "Employee" && <EmployeeView state={state} />}
            {role === "HR" && <HrView />}
          </div>
        </Panel>
      </Page>
    </Scene>
  );
}
