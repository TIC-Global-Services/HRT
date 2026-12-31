import PlatformHero from "@/components/platform/PlatformHero";
import Workforce from "@/components/platform/WorkForce";
import BetterPeople from "@/components/platform/BetterPeople";
import IntegrationsTrust from "@/components/platform/IntegrationsTrust";
import Insights from "@/components/platform/Insights";
import OneConnect from "@/components/platform/OneConnect";
import BuildFor from "@/components/platform/BuildFor";

export const metadata = {
  title: "Platform",
  description: "Explore the Claripa platform for workforce health, talent retention, and leadership.",
};

export default function PlatformPage() {
  return (
    <div className="flex-1 w-full flex flex-col bg-surface-warm">
      <PlatformHero />
      {/* <Workforce />
      <OneConnect /> */}
      <BuildFor />
      {/* <Tools /> */}
      {/* <BetterPeople /> */}
      {/* <TrustedByTeams /> */}
      {/* <IntegrationsTrust /> */}
      {/* <Insights /> */}
    </div>
  )
}
