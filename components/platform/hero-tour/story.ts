// Sample data for the platform hero tour. One company goal runs through every screen.

export interface Scenario {
  ask: string;
  goals: [string, string, string];
  results: [string, string, string];
  manager: string;
  managerSales: string;
  maya: string;
  kabir: string;
  leela: string;
  tara: string;
  tasks: [string, string, string];
  aiTask: string;
  slip: string;
}

export const scenarios: Scenario[] = [
  {
    ask: "New customers wait too long to get started. Let us fix that.",
    goals: [
      "Get new customers live in ten days",
      "Halve early support requests",
      "Make the first month effortless",
    ],
    results: ["Down from 26 days today", "From 140 to 70 a month", "Nine in ten finish setup unaided"],
    manager: "Rebuild setup around self-service",
    managerSales: "Hand over every deal with a complete brief",
    maya: "Launch the guided setup flow",
    kabir: "Automate customer data import",
    leela: "Refresh the old help pages",
    tara: "Run handover calls for new accounts",
    tasks: [
      "Publish the welcome checklist",
      "Review import error messages",
      "Test setup with five customers",
    ],
    aiTask: "Write a short guide for the import step",
    slip: "The data import",
  },
  {
    ask: "Our best customers should want to buy from us again.",
    goals: [
      "Grow repeat business in every region",
      "Reply to every request in a day",
      "Give each key account a yearly plan",
    ],
    results: ["From 38% to 50% of revenue", "Down from three days", "60 plans agreed by March"],
    manager: "Show customers the value they get",
    managerSales: "Review every key account each quarter",
    maya: "Build the customer value report",
    kabir: "Connect usage data to accounts",
    leela: "Refresh the old help pages",
    tara: "Agree plans with twelve accounts",
    tasks: [
      "Share the first report draft",
      "Review import error messages",
      "Collect feedback from three accounts",
    ],
    aiTask: "Summarise the top five customer questions",
    slip: "The usage data link",
  },
  {
    ask: "Good people should see a future here.",
    goals: [
      "Fill half of open roles from within",
      "Give everyone a growth conversation",
      "Help new managers find their feet",
    ],
    results: ["Up from 22% today", "One each quarter, for all staff", "Every new manager gets a mentor"],
    manager: "Prepare two people for bigger roles",
    managerSales: "Open one stretch project per team",
    maya: "Lead a project from start to finish",
    kabir: "Complete the cloud certification",
    leela: "Refresh the old help pages",
    tara: "Shadow two regional reviews",
    tasks: ["Draft the project plan", "Review import error messages", "Present progress to the team"],
    aiTask: "Prepare three questions for your mentor",
    slip: "The certification",
  },
];

export const nextSteps = [
  {
    label: "Free up time",
    outcome: "Two smaller tasks move to next month, so this one gets three clear days.",
  },
  { label: "Get expert help", outcome: "A specialist joins for two sessions to solve the open questions." },
  { label: "Split the work", outcome: "The work ships in two parts. The first is due on Friday." },
];

export type Role = "CEO" | "Manager" | "Employee" | "HR";

export interface TourState {
  scenario: number;
  goal: string;
  published: boolean;
  leelaLinked: boolean;
  done: boolean[];
  aiTask: boolean;
  nextStep: number | null;
  assigned: string[];
  role: Role;
}

export type TourAction =
  | { type: "scenario"; index: number }
  | { type: "goal"; value: string }
  | { type: "publish" }
  | { type: "linkLeela" }
  | { type: "toggleTask"; index: number }
  | { type: "addTask" }
  | { type: "nextStep"; index: number }
  | { type: "assign"; id: string }
  | { type: "role"; role: Role };

export const initialState: TourState = {
  scenario: 0,
  goal: scenarios[0].goals[0],
  published: false,
  leelaLinked: false,
  done: [false, false, false, false],
  aiTask: false,
  nextStep: null,
  assigned: [],
  role: "CEO",
};

export function tourReducer(state: TourState, action: TourAction): TourState {
  switch (action.type) {
    case "scenario":
      return { ...initialState, scenario: action.index, goal: scenarios[action.index].goals[0] };
    case "goal":
      return { ...state, goal: action.value, published: false };
    case "publish":
      return { ...state, published: true };
    case "linkLeela":
      return { ...state, leelaLinked: true };
    case "toggleTask":
      return { ...state, done: state.done.map((d, i) => (i === action.index ? !d : d)) };
    case "addTask":
      return { ...state, aiTask: true };
    case "nextStep":
      return { ...state, nextStep: action.index };
    case "role":
      return { ...state, role: action.role };
    case "assign":
      return {
        ...state,
        assigned: state.assigned.includes(action.id)
          ? state.assigned.filter((id) => id !== action.id)
          : [...state.assigned, action.id],
      };
  }
}

// Progress of Maya's three objectives, driven by the tasks ticked off.
export function mayaObjectives(state: TourState) {
  const s = scenarios[state.scenario];
  const [a, b, c, d] = state.done;
  return [
    { title: s.maya, value: 40 + (a ? 22 : 0) + (c ? 18 : 0) + (d ? 12 : 0) },
    { title: "Keep support replies under a day", value: 55 + (b ? 25 : 0) },
    { title: "Finish the product analytics course", value: 60 },
  ];
}

export const average = (values: number[]) =>
  Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);

export const kabirProgress = (state: TourState) => (state.nextStep === null ? 28 : 64);
