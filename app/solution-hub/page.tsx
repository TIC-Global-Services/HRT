import HeroSection from "@/components/home/HomeHero";
import Workforce from "@/components/home/WorkForce";
import BetterPeople from "@/components/home/BetterPeople";
import IntegrationsTrust from "@/components/home/IntegrationsTrust";
import Insights from "@/components/home/Insights";
import OneConnect from "@/components/home/OneConnect";
import SolutionHubContent from "@/components/solution";
import BuildFor from "@/components/home/BuildFor";

export const metadata = {
  title: "Solution Hub",
  description: "Explore Claripa solutions for workforce health, talent retention, and leadership.",
};

export default function SolutionHubPage() {
  // return <SolutionHubContent />;
  return (
    <div className="flex-1 w-full flex flex-col bg-white">
      <HeroSection />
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
