import SolutionsHero from "@/components/solution/SolutionsHero";
import Workforce from "@/components/solution/WorkForce";
import BetterPeople from "@/components/solution/BetterPeople";
import IntegrationsTrust from "@/components/solution/IntegrationsTrust";
import Insights from "@/components/solution/Insights";
import OneConnect from "@/components/solution/OneConnect";
import BuildFor from "@/components/solution/BuildFor";

export const metadata = {
  title: "Solution Hub",
  description: "Explore Claripa solutions for workforce health, talent retention, and leadership.",
};

export default function SolutionsPage() {
  return (
    <div className="flex-1 w-full flex flex-col bg-surface-warm">
      <SolutionsHero />
      <Workforce />
      <OneConnect />
      <BuildFor />
      {/* <Tools /> */}
      {/* <BetterPeople /> */}
      {/* <TrustedByTeams /> */}
      <IntegrationsTrust />
      {/* <Insights /> */}
    </div>
  )
}
