import { MessageSquare, Tag, ThumbsUp } from "lucide-react";
import DemoForm from "@/components/book-a-demo/DemoForm";
import ContactHero from "@/components/contact-us/ContactHero";

export const metadata = {
  title: "Book a Demo",
  description: "Book a personalised Claripa walkthrough for your team.",
};

const demoBenefits = [
  {
    icon: MessageSquare,
    title: "Personalised demo",
    description:
      "See Claripa set up around your teams and the signals that matter to you.",
  },
  {
    icon: ThumbsUp,
    title: "Time with an HR expert",
    description: "Talk through your performance challenges with a consultant.",
  },
  {
    icon: Tag,
    title: "Transparent pricing",
    description: "Get a plan that fits your size and scope.",
  },
];

export default function BookADemoPage() {
  return (
    <div className="bg-[#F7F6F3] text-[#002e40] font-sora min-h-screen">
      <section className="py-10 sm:py-12 lg:py-[66px] pb-14 sm:pb-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-10 lg:gap-[60px] px-[5%]">
        <ContactHero
          eyebrow="BOOK A DEMO"
          title="See Claripa in action"
          description="Tell us about your team and we’ll get back to you within one business day."
          benefits={demoBenefits}
        />
        <DemoForm />
      </section>
    </div>
  );
}
