"use client";

import { CalendarCheck, Check, ListChecks, MessageSquareText, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { average, mayaObjectives, scenarios } from "../story";
import {
  ActionButton,
  AskPanel,
  Avatar,
  Bar,
  Bubble,
  Page,
  Panel,
  PanelTitle,
  Ring,
  Scene,
  Status,
} from "../ui";
import type { SceneProps } from "./types";

const due = [
  { day: "23", label: "Due today" },
  { day: "25", label: "Due in 2 days" },
  { day: "29", label: "Due in 6 days" },
  { day: "30", label: "Drafted with AI" },
];

export default function DailyWork({ state, dispatch }: SceneProps) {
  const s = scenarios[state.scenario];
  const objectives = mayaObjectives(state);
  const tasks = state.aiTask ? [...s.tasks, s.aiTask] : s.tasks;
  const open = tasks.filter((_, index) => !state.done[index]).length;
  const nudge =
    open === 0
      ? "All done. Reena can see this progress without asking for an update."
      : state.done[0]
        ? `Good progress. ${open} ${open === 1 ? "task" : "tasks"} to go.`
        : "The first task is due today and moves your main objective the most.";

  return (
    <Scene>
      <Page title="Hola, Maya!" note="Here is your performance health at a glance.">
        <Panel>
          <PanelTitle icon={ListChecks}>OKR progress</PanelTitle>
          <div className="mt-2.5 flex items-center gap-4 @2xl:mt-3 @2xl:gap-7">
            <Ring
              value={average(objectives.map((objective) => objective.value))}
              className="size-16 @2xl:size-24"
            />
            <ul className="flex min-w-0 flex-1 flex-col gap-1.5 @2xl:gap-3">
              {objectives.map((objective) => (
                <li key={objective.title}>
                  <span className="mb-1 flex justify-between gap-3 text-[11px] @2xl:text-xs">
                    <span className="truncate">{objective.title}</span>
                    <span className="flex shrink-0 items-center gap-2 font-medium">
                      <span className="hidden @2xl:block">
                        <Status />
                      </span>
                      {objective.value}%
                    </span>
                  </span>
                  <Bar value={objective.value} />
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <div className="flex min-h-0 flex-1 gap-3">
          <Panel className="hidden w-[36%] shrink-0 flex-col @2xl:flex">
            <PanelTitle icon={MessageSquareText}>Manager feedback</PanelTitle>
            <div className="mt-3 flex items-center gap-2.5 rounded-lg bg-[#F4F6F7] p-2.5">
              <Avatar id="Reena" />
              <span className="text-xs font-medium leading-tight">
                Reena Thomas
                <span className="mt-0.5 block text-[11px] font-normal text-[#62737A]">Manager</span>
              </span>
            </div>
            <p className="mt-3 text-xs leading-[1.5]">
              Clear updates, and customers notice the care you take. Share your approach with the team.
            </p>
            <p className="mt-3 text-xs font-medium">Development areas</p>
            <ol className="mt-1 list-inside list-decimal text-xs leading-[1.6] text-[#4A5B63]">
              <li>Data skills</li>
              <li>Planning</li>
            </ol>
          </Panel>
          <Panel className="flex min-h-0 min-w-0 flex-1 flex-col">
            <PanelTitle
              icon={CalendarCheck}
              aside={<span className="text-[11px] text-[#62737A] @2xl:text-xs">{open} open</span>}
            >
              Upcoming tasks
            </PanelTitle>
            <ul className="mt-2 flex flex-col">
              {tasks.map((task, index) => {
                const done = state.done[index];
                return (
                  <li
                    key={task}
                    className={cn(index > 0 && "border-t border-[#EDF0F1]", index === 3 && "animate-sig-up")}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done}
                      onClick={() => dispatch({ type: "toggleTask", index })}
                      className="group flex w-full cursor-pointer items-center gap-3 py-2 text-left @2xl:py-2"
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                          done
                            ? "border-[#3C8534] bg-[#3C8534] text-white"
                            : "border-[#B9CAD1] text-transparent group-hover:border-[#F8720C]",
                        )}
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block text-xs leading-[1.35]",
                            done && "text-[#62737A] line-through",
                          )}
                        >
                          {task}
                        </span>
                        <span
                          className={cn(
                            "hidden text-[11px] @2xl:block",
                            index === 0 && !done ? "text-[#CA351A]" : "text-[#62737A]",
                          )}
                        >
                          {done ? "Done" : due[index].label}
                        </span>
                      </span>
                      <span className="hidden rounded-lg bg-[#E0ECF2] px-2 py-1 text-center text-[10px] leading-tight @2xl:block">
                        <span className="block text-xs font-medium">{due[index].day}</span>Dec
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </Page>

      <AskPanel className="@max-2xl:flex-row @max-2xl:items-center @max-2xl:justify-between @2xl:w-[30%]">
        <div aria-live="polite" className="hidden @2xl:block">
          <Bubble from="ai">{nudge}</Bubble>
        </div>
        <ActionButton
          disabled={state.aiTask}
          onClick={() => dispatch({ type: "addTask" })}
          className="@2xl:self-start"
        >
          {state.aiTask ? <Check className="size-3.5" /> : <Sparkles className="size-3.5" />}
          {state.aiTask ? "Task added" : "Draft a task"}
        </ActionButton>
        <div className="hidden border-t border-[#E9EDEF] pt-3 @2xl:block">
          <p className="text-xs font-semibold">Status</p>
          <div className="mt-2 rounded-xl bg-[#E6EFE1] p-3 text-xs leading-[1.45]">
            <span className="block text-[11px] text-[#4A5B63]">Yesterday</span>
            <span className="block font-medium">Check-in complete</span>
            Reena has read your update.
          </div>
        </div>
      </AskPanel>
    </Scene>
  );
}
