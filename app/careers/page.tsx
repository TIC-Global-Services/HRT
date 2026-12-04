import { Metadata } from "next";
import ApplicationForm from "@/components/careers/ApplicationForm";

export const metadata: Metadata = {
  title: "Join Our Talent Network | Claripa AI & HRT Consulting",
  description:
    "Submit your profile and resume to the HRT Talent Network. Explore career opportunities with Claripa and HRT Consulting.",
};

export default function CareersApplyPage() {
  return (
    // The root layout already provides <main> and the space under the fixed navbar
    <div className="w-full min-h-screen bg-[#F7F6F3] text-[#142938] font-sora pt-6 sm:pt-10 pb-16 sm:pb-24">
      <header className="max-w-3xl mx-auto px-4 sm:px-6 mb-7 sm:mb-9 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-3 duration-500 motion-reduce:animate-none">
        <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold font-geist-mono text-brand-orange uppercase mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0" />
          HRT Talent Network
        </p>

        <h1 className="font-sora text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] text-[#002E40] leading-[1.12] text-balance">
          Join Our Talent Network
        </h1>

        <p className="font-sora text-sm sm:text-base text-[#62737A] leading-[1.45] mt-3 max-w-xl text-balance">
          We are always looking to connect with exceptional professionals. Share your background,
          experience, and career goals with us to be considered for current and upcoming opportunities.
        </p>
      </header>

      {/* Main Form Component */}
      <ApplicationForm />
    </div>
  );
}
