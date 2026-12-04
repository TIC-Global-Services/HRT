import AboutHeroCollage from "@/components/about-us/AboutHeroCollage";
import BlurText from "@/components/ui/BlurText";

export interface AboutHeroProps {
  eyebrow?: string;
  title?: string;
}

export default function AboutHero({
  eyebrow = "WHO WE ARE",
  title = "Turning people Strategy Into Performance",
}: AboutHeroProps) {
  return (
    <section className="overflow-x-clip pt-6 sm:pt-8 pb-10 sm:pb-14 px-[5%]">
      <AboutHeroCollage />

      {/* Eyebrow & Main Title */}
      <div className="flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-6 sm:mt-8">
        <p className="font-geist-mono text-xs sm:text-sm font-semibold tracking-tight uppercase text-brand-orange mb-3 sm:mb-4 animate-in fade-in slide-in-from-bottom-3 fill-mode-both delay-300 duration-700 motion-reduce:animate-none">
          {eyebrow}
        </p>
        <BlurText
          as="h1"
          delay={90}
          trigger="load"
          text={title}
          className="font-sora text-balance text-[#002E40] text-3xl sm:text-5xl lg:text-7xl font-normal tracking-tight leading-[1.08]"
        />
      </div>
    </section>
  );
}
