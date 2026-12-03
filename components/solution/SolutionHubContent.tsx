import SolutionsHero from "./SolutionsHero";
import SolutionFinder from "./SolutionFinder";
import SolutionOutcomes from "./SolutionOutcomes";
import BetterPeople from "./BetterPeople";
import ThreeWays from "./ThreeWays";
import PerformanceJorney from "./PerformanceJorney";
import Outcomes from "./Outcomes";

export default function SolutionHubContent() {
  return (
    <div className="w-full bg-[#F7F6F3] text-[#003247]">
      <SolutionsHero />
      <SolutionFinder />
      <ThreeWays/>
      <PerformanceJorney/>
      {/* <SolutionOutcomes /> */}
      <Outcomes />
      <BetterPeople/>
    </div>
  );
}
