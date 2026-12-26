import DemoButton from "@/components/shared/DemoButton";
import SectionEyebrow from "./SectionEyebrow";
import BlurText from "@/components/ui/BlurText";

export interface ImpactCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function ImpactCTA({
  eyebrow = "SEE CLARIPA IN ACTION",
  title = "Make Your Next Move.",
  description = "Book a personalised walkthrough and see what Claripa sees in your organisation.",
  buttonText = "Book a Demo",
  buttonHref = "/book-a-demo",
}: ImpactCTAProps) {
  return (
    <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 my-9 md:my-14 p-7 md:p-11 rounded-[22px] bg-surface-cream">
      <div>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <BlurText
          as="h2"
          delay={20}
          text={title}
          className="my-2.5 text-brand-teal font-sora text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-normal tracking-[-0.05em]"
        />
        <BlurText
          as="p"
          delay={20}
          text={description}
          className="m-0 text-text-muted font-sora text-sm"
        />
      </div>
      <DemoButton href={buttonHref}>{buttonText}</DemoButton>
    </section>
  );
}
