"use client";

import { ArrowRight, ArrowUp, Check, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { scenarios } from "../story";
import { ActionButton, Scene, AskPanel, Bubble, Panel, PanelTitle, Pill, useTypewriter, Page } from "../ui";
import type { SceneProps } from "./types";

const asks = ["Faster start", "Repeat business", "Grow our people"];

export default function SetGoals({ state, dispatch, onNext }: SceneProps) {
  const [picked, setPicked] = useState(0);
  const [run, setRun] = useState(0);
  const [ownGoal, setOwnGoal] = useState("");
  const { typed, finished } = useTypewriter(scenarios[picked].ask, run);
  const drafting = run > 0 && !finished;
  const { goals, results } = scenarios[state.scenario];

  // The goals arrive once the prompt has been written.
  useEffect(() => {
    if (finished) dispatch({ type: "scenario", index: picked });
  }, [finished, picked, dispatch]);

  return (
    <Scene>
      <Page title="Strategic goals" note="Performance year 2027">
        <Panel className="flex min-h-0 flex-1 flex-col">
          <PanelTitle
            icon={Target}
            aside={
              <ActionButton
                disabled={state.published || drafting}
                className={cn(drafting && "disabled:bg-[#9FB2BA]")}
                onClick={() => dispatch({ type: "publish" })}
              >
                {state.published && <Check className="size-3.5" />}
                {state.published ? "Published" : "Publish goals"}
              </ActionButton>
            }
          >
            Draft goals
          </PanelTitle>
          <p className="mt-1.5 hidden text-xs text-[#62737A] @2xl:block">
            Three goals drafted from your prompt. Edit the first one to make it yours.
          </p>

          <ol className="mt-3 flex min-h-0 flex-col gap-2 @2xl:mt-4 @2xl:flex-1 @2xl:gap-3">
            {goals.map((goal, index) => (
              <li
                key={`${state.scenario}-${index}`}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-opacity duration-300 @2xl:flex-1 @2xl:px-4 @2xl:py-3",
                  index === 0 ? "border-[#F8720C] bg-[#FFF8F2]" : "border-[#E3E8EA]",
                  drafting ? "opacity-30" : run > 0 && "animate-sig-up",
                )}
                style={{ "--d": `${index * 0.12}s` } as React.CSSProperties}
              >
                <span className="text-xs text-[#62737A]">{index + 1}</span>
                <span className="min-w-0 flex-1">
                  {index === 0 ? (
                    <input
                      aria-label="First strategic goal"
                      value={state.goal}
                      maxLength={52}
                      onChange={(event) => dispatch({ type: "goal", value: event.target.value })}
                      className="w-full min-w-0 bg-transparent text-xs font-medium outline-none focus-visible:underline focus-visible:decoration-[#F8720C] focus-visible:underline-offset-4 @2xl:text-sm"
                    />
                  ) : (
                    <span className="block text-xs font-medium @2xl:text-sm">{goal}</span>
                  )}
                  <span className="mt-1.5 hidden text-xs text-[#62737A] @2xl:block">{results[index]}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-auto hidden min-h-9 items-center pt-3 @2xl:flex">
            {state.published && (
              <button
                type="button"
                onClick={onNext}
                className="inline-flex animate-sig-fade cursor-pointer items-center gap-1.5 text-xs font-medium text-[#C2500A] hover:underline"
              >
                Goals shared. See them cascade
                <ArrowRight className="size-3.5" />
              </button>
            )}
          </div>
        </Panel>
      </Page>

      <AskPanel className="order-first @2xl:order-none">
        <div className="hidden @2xl:block">
          <Bubble from="ai">What should the company achieve this year? Pick a direction.</Bubble>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {asks.map((ask, index) => (
            <Pill
              key={ask}
              active={picked === index}
              onClick={() => {
                setPicked(index);
                setRun((value) => value + 1);
              }}
            >
              {ask}
            </Pill>
          ))}
        </div>
        <Bubble from="me">
          {run ? typed : scenarios[0].ask}
          {drafting && <span className="ml-0.5 animate-pulse">|</span>}
        </Bubble>
        {!drafting && (
          <div className="hidden @2xl:block">
            <Bubble from="ai">
              I drafted three strategic goals for the year. You can edit them before you publish.
            </Bubble>
          </div>
        )}
        <form
          className="mt-auto hidden items-center gap-2 rounded-full border border-[#D5DEE2] py-1 pl-3.5 pr-1 focus-within:border-[#254F5F] @2xl:flex"
          onSubmit={(event) => {
            event.preventDefault();
            const own = ownGoal.trim();
            if (!own) return;
            dispatch({ type: "goal", value: own });
            setOwnGoal("");
          }}
        >
          <input
            aria-label="Write your own goal"
            placeholder="Write your own goal"
            value={ownGoal}
            maxLength={52}
            onChange={(event) => setOwnGoal(event.target.value)}
            className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[#62737A]"
          />
          <button
            type="submit"
            aria-label="Use this goal"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#254F5F] text-white hover:bg-[#174453]"
          >
            <ArrowUp className="size-4" />
          </button>
        </form>
      </AskPanel>
    </Scene>
  );
}
