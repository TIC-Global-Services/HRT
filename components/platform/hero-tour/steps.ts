import {
  Activity,
  LayoutDashboard,
  ListChecks,
  MessagesSquare,
  Network,
  Sprout,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import CascadeGoals from "./scenes/CascadeGoals";
import CoachConversation from "./scenes/CoachConversation";
import DailyWork from "./scenes/DailyWork";
import GrowSkills from "./scenes/GrowSkills";
import RoleDashboards from "./scenes/RoleDashboards";
import SetGoals from "./scenes/SetGoals";
import SpotSignals from "./scenes/SpotSignals";
import type { SceneProps } from "./scenes/types";
import type { PersonId } from "./ui";

export interface TourStep {
  name: string;
  /** The problem this step answers, struck through once it is on screen. */
  problem?: string;
  title: string;
  text: string;
  tryIt: string;
  icon: LucideIcon;
  /** Who is signed in on this screen. */
  who: PersonId;
  Scene: ComponentType<SceneProps>;
}

export const steps: TourStep[] = [
  {
    name: "Set",
    title: "AI-assisted OKR creation",
    text: "Create company OKRs from strategic objectives, with AI support.",
    tryIt: "Pick a direction and watch the goals change.",
    icon: Target,
    who: "Vikram",
    Scene: SetGoals,
  },
  {
    name: "Cascade",
    problem: "Goals that lose direction",
    title: "Cascade goals",
    text: "Cascade OKRs from the CEO through managers to employee level, so every objective supports a company goal.",
    tryIt: "Select a person to trace their goal. Leela’s needs a link.",
    icon: Network,
    who: "Reena",
    Scene: CascadeGoals,
  },
  {
    name: "Work",
    title: "Daily task tracking",
    text: "Create tasks linked to OKRs with AI support, then track completion day to day with AI nudges.",
    tryIt: "Tick off a task and see progress move.",
    icon: ListChecks,
    who: "Maya",
    Scene: DailyWork,
  },
  {
    name: "Signal",
    problem: "Problems spotted too late",
    title: "Spot the Signals.",
    text: "Identify performance gaps early through regular AI check-ins, progress monitoring and timely management interventions.",
    tryIt: "Drag through the weeks.",
    icon: Activity,
    who: "Reena",
    Scene: SpotSignals,
  },
  {
    name: "Act",
    title: "Act with Confidence.",
    text: "Support manager–team member conversations with an AI coach, and get a performance summary written for you.",
    tryIt: "Choose what you agreed with Kabir.",
    icon: MessagesSquare,
    who: "Reena",
    Scene: CoachConversation,
  },
  {
    name: "Grow",
    problem: "Potential that goes unnoticed",
    title: "Skill gaps & interventions",
    text: "Assess behavioural competencies, identify strengths and skill gaps, and get recommended interventions with AI support.",
    tryIt: "Select a skill and add an action.",
    icon: Sprout,
    who: "Reena",
    Scene: GrowSkills,
  },
  {
    name: "See",
    problem: "Performance surprises at review time",
    title: "From Organizational Goals to Everyday Impact.",
    text: "Role-based dashboards give CEOs and managers visibility down to skip-level employees, and HR a 360° organizational view.",
    tryIt: "Switch roles, or open Product.",
    icon: LayoutDashboard,
    who: "Vikram",
    Scene: RoleDashboards,
  },
];
