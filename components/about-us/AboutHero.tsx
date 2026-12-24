import AboutHeroCollage from "@/components/about-us/AboutHeroCollage";
import BlurText from "@/components/ui/BlurText";

export interface AboutHeroProps {
  eyebrow?: string;
  title?: string;
  /** Orange lead-in at the start of the description */
  lead?: string;
  description?: string;
}

export default function AboutHero({
  eyebrow = "WHO WE ARE",
  title = "Turning People Strategy Into Performance",
  lead = "HRT Consulting, the practice",
  description = "We partner with organisations to turn business priorities into people strategies that drive long-term growth, across every stage of the people journey. HRT Consulting shapes the strategy. Claripa, our AI-powered performance management platform, moves it forward every day, one person and one goal at a time.",
}: AboutHeroProps) {
  return (
    <section className="overflow-x-clip pt-6 sm:pt-8 pb-10 sm:pb-14 px-[5%]">
      <AboutHeroCollage />

      {/* Eyebrow & Main Title */}
      <div className="flex flex-col items-center text-center max-w-6xl mx-auto mt-8 sm:mt-12">
        <p className="font-geist-mono text-xs sm:text-sm font-semibold tracking-tight uppercase text-brand-orange mb-3 sm:mb-4 animate-in fade-in slide-in-from-bottom-3 fill-mode-both delay-300 duration-700 motion-reduce:animate-none">
          {eyebrow}
        </p>
        <BlurText
          as="h1"
          delay={90}
          trigger="load"
          text={title}
          className="max-w-5xl font-sora text-[#002E40] text-3xl sm:text-5xl lg:text-7xl font-normal tracking-tight leading-[1.08]"
        />
        <p className="mt-5 sm:mt-7 font-sora text-base lg:text-xl font-normal tracking-[-0.02em] leading-normal lg:leading-[1.25] text-[#62737A] animate-in fade-in slide-in-from-bottom-3 fill-mode-both delay-700 duration-700 motion-reduce:animate-none">
          <span className="text-brand-orange">{lead}</span> {description}
        </p>
      </div>
    </section>
  );
}
