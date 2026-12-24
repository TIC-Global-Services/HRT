import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface WhereWeAreProps {
  heading?: string;
  ctaText?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function WhereWeAre({
  heading = "Join the HRT \nTalent Network",
  ctaText = "BEGIN A CAREER WITH US",
  imageSrc = "/join_claripa.png",
  imageAlt = "Claripa team together in the office",
}: WhereWeAreProps) {
  return (
    <section
      id="careers-banner"
      aria-label="Claripa team and careers"
      className="pt-8 sm:pt-10 lg:pt-12 pb-3 sm:pb-4 lg:pb-5 px-4 sm:px-6 lg:px-[5%]"
    >
      <div className="relative w-full aspect-[16/7.5] sm:aspect-[16/6.5] lg:aspect-[16/5.8] min-h-[260px] sm:min-h-[340px] md:min-h-[400px] lg:min-h-[440px] rounded-[28px] sm:rounded-[30px] md:rounded-[30px] overflow-hidden border border-[#E5EAEB] shadow-xs bg-[#EAE8E3]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1330px) 100vw, 1330px"
          className="object-cover object-center"
        />

        {/* Subtle bottom scrim for crisp white typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061A22]/85 via-[#061A22]/25 to-transparent pointer-events-none"
        />

        {/* Bottom Overlay Content: Careers Heading + CTA Button */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 md:p-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col">
            <h2 className="font-sora text-white text-xl sm:text-3xl md:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.12] whitespace-pre-line drop-shadow-xs">
            {heading}
          </h2>
          <p className="text-[#ECE9E3] font-normal max-w-3xl mt-2 font-sora tracking-tight">
            We are always looking to connect with talented professionals who are passionate about what they do and ready for their next career opportunity. Share your profile with us and become a part of the HRT Talent Network. We will reach out when an opportunity aligns with your experience, skills and aspirations
          </p>
          </div>

          <Link
            href="/careers"
            className="inline-flex items-center justify-center gap-2 self-start sm:self-end px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#254F5F66] hover:bg-white text-white hover:text-[#002E40] backdrop-blur-md border border-[#254F5F80] font-geist-mono text-[11px] sm:text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-sm shrink-0"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
