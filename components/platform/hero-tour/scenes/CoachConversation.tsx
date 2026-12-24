"use client";

import { Check, Handshake } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { kabirProgress, nextSteps } from "../story";
import {
  Scene,
  AskPanel,
  Avatar,
  Bar,
  Bubble,
  Panel,
  PanelTitle,
  Pill,
  Page,
  Status,
  useTypewriter,
} from "../ui";
import type { SceneProps } from "./types";

const tips = [
  {
    tip: "Open with their recent win",
    why: "Kabir closed two objectives last month. Say so before you turn to the delay.",
  },
  {
    tip: "Talk about workload first",
    why: "It came up in both check-ins. Ask how the week looks before you discuss dates.",
  },
  { tip: "Leave with one change", why: "Pick a single thing that will be different by next week." },
];

export default function CoachConversation({ state, dispatch }: SceneProps) {
  const [covered, setCovered] = useState([false, false, false]);
  const [run, setRun] = useState(0);
  const chosen = state.nextStep;
  const { typed, finished } = useTypewriter(chosen === null ? "" : nextSteps[chosen].outcome, run, 18);
  const agreed = chosen !== null;

  return (
    <Scene>
      <Page title="1:1 with Kabir" note="Today, 30 minutes">
        <Panel className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-center gap-3">
            <Avatar id="Kabir" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium @2xl:text-sm">Kabir Joshi</span>
                <Status late={!agreed}>{agreed ? "Back on track" : "Delayed"}</Status>
              </div>
              <div className="mt-2">
                <Bar value={kabirProgress(state)} late={!agreed} />
              </div>
            </div>
          </div>

          <ul className="mt-3 flex flex-col gap-2 @2xl:mt-4 @2xl:flex-1">
            {tips.map(({ tip, why }, index) => (
              <li
                key={tip}
                className={cn(
                  "flex items-start gap-3 rounded-xl border p-1.5 transition-colors @2xl:flex-1 @2xl:items-center @2xl:p-3.5",
                  covered[index] ? "border-[#CFE0C8] bg-[#F6FAF4]" : "border-[#E9EDEF]",
                )}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={covered[index]}
                  aria-label={`Covered: ${tip}`}
                  onClick={() => setCovered((c) => c.map((value, i) => (i === index ? !value : value)))}
                  className={cn(
                    "flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 transition-colors",
                    covered[index]
                      ? "border-[#3C8534] bg-[#3C8534] text-white"
                      : "border-[#B9CAD1] text-transparent hover:border-[#F8720C]",
                  )}
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </button>
                <button
                  type="button"
                  aria-hidden="true"
                  tabIndex={-1}
                  onClick={() => setCovered((c) => c.map((value, i) => (i === index ? !value : value)))}
                  className="min-w-0 flex-1 cursor-pointer pt-0.5 text-left"
                >
                  <span className="block text-xs font-medium @2xl:text-[13px]">{tip}</span>
                  <span className="mt-1 hidden text-xs leading-[1.45] text-[#62737A] @2xl:block">{why}</span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <div>
            <PanelTitle icon={Handshake}>What did you agree?</PanelTitle>
            <div className="mt-2.5 flex flex-wrap gap-1.5 @2xl:gap-2">
              {nextSteps.map((step, index) => (
                <Pill
                  key={step.label}
                  active={chosen === index}
                  onClick={() => {
                    dispatch({ type: "nextStep", index });
                    setRun((value) => value + 1);
                  }}
                >
                  {step.label}
                </Pill>
              ))}
            </div>
          </div>
        </Panel>
      </Page>

      <AskPanel>
        <div className="hidden @2xl:block">
          <Bubble from="ai">
            I prepared three tips from Kabir’s check-ins. Choose what you agreed and I will write it up.
          </Bubble>
        </div>
        <div
          aria-live="polite"
          className="min-h-[52px] rounded-xl border border-dashed border-[#C9D6DB] p-3 text-[11px] leading-[1.45] @2xl:min-h-[120px] @2xl:text-xs"
        >
          <span className="mb-1 block font-medium">Meeting summary</span>
          <span className={cn(!agreed && "text-[#62737A]")}>
            {agreed ? (run ? typed : nextSteps[chosen].outcome) : "Your summary appears here."}
          </span>
        </div>
        {finished && (
          <p className="hidden animate-sig-fade text-xs text-[#3C8534] @2xl:block">
            Shared with Kabir. Follow-up set for next week.
          </p>
        )}
      </AskPanel>
    </Scene>
  );
}
