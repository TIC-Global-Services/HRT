import ChessHero from "./ChessHero";
import SolutionFinder from "./SolutionFinder";
import SolutionOutcomes from "./SolutionOutcomes";
import BetterPeople from "./BetterPeople";
import ThreeWays from "./ThreeWays";
import PerformanceJorney from "./PerformanceJorney";
import Outcomes from "./Outcomes";

export default function HomeContent() {
  return (
    <div className="w-full bg-[#F7F6F3] text-[#003247]">
      <ChessHero />
      <SolutionFinder />
      <ThreeWays/>
      <PerformanceJorney/>
      {/* <SolutionOutcomes /> */}
  
      <Outcomes />
      {/* <BetterPeople/> */}
    </div>
  );
}
