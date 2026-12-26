import PageIntro from "@/components/shared/PageIntro";
import { Clock, MessageSquare, Users, type LucideIcon } from "lucide-react";
import BlurText from "@/components/ui/BlurText";


export interface ContactHeroProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  benefits?: { icon: LucideIcon; title: string; description: string }[];
}

const contactBenefits = [
  {
    icon: MessageSquare,
    title: "General enquiries",
    description: "Ask us anything about Claripa and how we work.",
  },
  {
    icon: Users,
    title: "The right person",
    description: "Your message goes to the team best placed to help.",
  },
  {
    icon: Clock,
    title: "A quick reply",
    description: "Expect to hear from us within one business day.",
  },
];

export default function ContactHero({
  eyebrow = "CONTACT US",
  title = "Let’s talk",
  description = "Tell us what you need and the right person will get back to you within one business day.",
  benefits = contactBenefits,
}: ContactHeroProps) {
  return (
    <div className="flex flex-col min-w-0 w-full max-w-2xl mx-auto lg:max-w-none">
      <PageIntro
        eyebrow={eyebrow}
        title={title}
        description={description}
        align="responsive"
      />
      <ul className="flex flex-col gap-4 mt-4 md:mt-8 m-0 p-0 list-none w-full max-w-xl mx-auto lg:max-w-none text-left">
        {benefits.map(
          ({ icon: Icon, title: benefitTitle, description: benefitDescription }) => (
            <li
              className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-3.5"
              key={benefitTitle}
            >
              <span className="grid w-10 h-10 place-items-center border border-[#e9e5df] rounded-[11px] bg-white text-[#254f5f] shrink-0">
                <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
              </span>
              <span className="flex flex-col gap-0.5">
                <strong className="text-[#002e40] font-sora text-base sm:text-lg font-semibold leading-tight">
                  <BlurText as="span" text={benefitTitle} trigger="load" delay={20} />
                </strong>
                <BlurText
                  as="span"
                  text={benefitDescription}
                  trigger="load"
                  delay={20}
                  className="text-[#62737a] font-sora text-[15px] sm:text-base leading-[1.4]"
                />
              </span>
            </li>
          )
        )}
      </ul>
      </div>
    );
  }
