import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ApplicationForm from "@/components/careers/ApplicationForm";

export const metadata: Metadata = {
  title: "Join Our Talent Network | Claripa AI & HRT Consulting",
  description:
    "Submit your profile and resume to the HRT Talent Network. Explore career opportunities with Claripa and HRT Consulting.",
};

export default function CareersApplyPage() {
  return (
    <main className="w-full min-h-screen bg-[#F7F6F3] text-[#142938] font-sora pt-24 sm:pt-28 pb-16 sm:pb-24">
      {/* Top Header / Breadcrumb */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 mb-6 sm:mb-8">
        <Link
          href="/about-us"
          className="inline-flex items-center gap-2 text-xs font-geist-mono font-medium text-[#62737A] hover:text-[#142938] uppercase tracking-wider transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to About Us</span>
        </Link>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold font-geist-mono tracking-tight text-brand-orange uppercase mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)] shrink-0" />
          <span>HRT Talent Network</span>
        </div>

        <h1 className="font-sora text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-[#002E40] leading-[1.15]">
          Join Our Talent Network
        </h1>

        <p className="font-sans text-sm sm:text-base text-[#62737A] leading-relaxed mt-3 max-w-2xl">
          We are always looking to connect with exceptional professionals. Share your background,
          experience, and career goals with us to be considered for current and upcoming opportunities.
        </p>
      </div>

      {/* Main Form Component */}
      <ApplicationForm />
    </main>
  );
}
