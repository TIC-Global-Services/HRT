"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import MakeYourNextMove from "@/components/shared/MakeYourNextMove";
import FlutedGlassBackground from "@/components/shared/FlutedGlassBackground";
import BlurText from "@/components/ui/BlurText";
import { defaultSolution, getSolutionBySlug } from "@/data/solutions";

export { MakeYourNextMove };

const Footer: React.FC = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const matchedSolution =
    pathname === "/solution-details"
      ? defaultSolution
      : pathname?.startsWith("/solution-details/")
        ? getSolutionBySlug(pathname.replace("/solution-details/", "").split("/")[0])
        : undefined;

  return (
    <footer
      className={`font-sora relative w-full max-w-full overflow-hidden text-slate-100 mt-auto transition-colors duration-200 ${isHome ? "bg-white" : "bg-[#F7F6F3]"
        }`}
    >
      {/* 1. "Make Your Next Move" CTA Section */}
      <div className="relative z-30">
        {matchedSolution ? (
          <MakeYourNextMove
            eyebrow={matchedSolution.finalCta.eyebrow}
            title={matchedSolution.finalCta.title}
            subtitle={matchedSolution.finalCta.subtitle}
            buttonText={matchedSolution.finalCta.buttonText}
            buttonHref={matchedSolution.finalCta.buttonHref}
          />
        ) : (
          <MakeYourNextMove />
        )}
      </div>

      {/* 2. Floating Frosted Glass Footer Section Container */}
      <div className="relative z-20 px-4 sm:px-6 lg:px-[5%] mt-2 sm:mt-30 mb-8 sm:mb-12">
        {/* Interactive Fluted Glass Background (HeroBg) (Layer z-0, behind the card) */}
        <div
          className="absolute -top-36 sm:-top-44 md:-top-48 lg:-top-62 left-1/2 -translate-x-1/2 w-[900px] sm:w-[1250px] md:w-[1450px] lg:w-[1680px] aspect-[2031/1131] pointer-events-none select-none z-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 16%, black 88%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 16%, black 88%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <FlutedGlassBackground
            colorA="#FFA812"
            colorB="#FF4D0A"
            background={isHome ? "#FFFFFF" : "#F7F6F3"}
            mouseStrength={1}
          />
        </div>

        {/* Ambient warm glow behind blinds crest */}
        <div
          className="absolute -top-28 sm:-top-36 left-1/2 -translate-x-1/2 w-[600px] sm:w-[850px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(240,106,37,0.18)_0%,rgba(255,160,80,0.08)_50%,transparent_75%)] pointer-events-none -z-10 blur-xl"
          aria-hidden="true"
        />


        {/* 3D Carved Wooden Chess Queen Piece (Layer z-10, behind the card) */}
        {/* Crown sticks out above the card, body blurs behind the frosted glass, and base peeks out below */}
        <div
          className="absolute -top-20 sm:-top-32 md:-top-36 lg:-top-50 -bottom-6 sm:-bottom-8 left-[20%] sm:left-[10%] md:left-[12%] lg:left-[14%] w-[240px] sm:w-[320px] md:w-[380px] lg:w-[540px] h-[800px] pointer-events-none select-none z-10"
          aria-hidden="true"
        >
          <div className="relative w-full h-full ">
            <Image
              src="/chess_queen.png"
              alt=""
              fill
              priority
              // sizes="(max-width: 640px) 240px, (max-width: 768px) 320px, (max-width: 1024px) 380px, 430px"
              className="object-contain object-top drop-shadow-2xl -rotate-10"
            />
          </div>
        </div>

        {/* Frosted Glass Floating Card (Layer z-20) */}
        <div
          className="relative z-20 rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] p-6 sm:p-10 lg:p-12 border border-white/30 backdrop-blur-3xl"
          style={{
            background:
              "linear-gradient(180deg, rgba(125, 152, 163, 0.76) 0%, rgba(85, 115, 126, 0.84) 55%, rgba(60, 88, 98, 0.90) 100%)",
            WebkitBackdropFilter: "blur(36px) saturate(140%)",
            backdropFilter: "blur(36px) saturate(140%)",
            boxShadow:
              "0 30px 60px -15px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.4)",
          }}
        >
          <div className="grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-y-9 sm:grid-cols-6 sm:gap-x-8 xl:grid-cols-[1.5fr_1.4fr_0.7fr_0.7fr_0.7fr] xl:gap-x-10">
            {/* Brand */}
            <div className="col-span-2 flex flex-col justify-start space-y-6 sm:col-span-3 xl:col-span-1">
              <div className="space-y-3.5">
                {/* Claripa Logo with White Letters & Vivid Orange Crown */}
                <Link
                  href="/"
                  className="inline-block transition-opacity hover:opacity-90"
                  aria-label="Claripa Home"
                >
                  <div className="relative h-7 sm:h-10 w-36">
                    <Image
                      src="/claripa_logo_white-new.png"
                      alt="Claripa"
                      fill
                      priority
                      className="object-contain object-left"
                    />
                  </div>
                </Link>

                {/* Tagline */}
                <BlurText
                  as="p"
                  delay={20}
                  text="Claripa by HRT Consulting brings together human resources, technology, and strategic consulting for better people decisions."
                  className="text-sm sm:text-base text-white leading-[1.45] sm:leading-[1.3] max-w-[290px] font-normal"
                />
              </div>

              {/* Get In Touch Pill Button */}
              <div className="pt-1">
                <Link
                  href="/contact-us"
                  className="demo-cta demo-cta-footer group inline-flex items-center gap-1.5 px-6 py-3.5 sm:px-5 sm:py-2.5 rounded-full text-white font-semibold text-xs tracking-wider uppercase transition-[translate,scale,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* CONTACT */}
            <div className="contents text-sm sm:col-span-3 sm:block sm:space-y-6 xl:col-span-1">
              <div className="col-span-2">
                <h3 className="mb-3 text-xs sm:mb-3.5 font-semibold uppercase tracking-wider text-white sm:text-sm">
                  Headquarters
                </h3>
                <address className="flex flex-col gap-1 not-italic text-white/90">
                  <span>HRT Consulting Private Limited</span>
                  <span>WeWork Lightbridge, 6th Floor</span>
                  <span>Hiranandani Business Park, Powai</span>
                  <span>Mumbai, Maharashtra 400072</span>
                </address>
              </div>
              <div className="order-4 min-w-0 sm:order-none">
                <h3 className="mb-2 text-xs sm:mb-2.5 font-semibold uppercase tracking-wider text-white sm:text-sm">
                  Email
                </h3>
                <a href="mailto:info@claripa.com" className="text-white/90 transition-colors [overflow-wrap:anywhere] hover:text-white max-sm:inline-block max-sm:py-1.5">
                  info@<wbr />claripa.com
                </a>
              </div>
            </div>

            {/* SOLUTIONS */}
            {/* <div>
              <h3 className="text-[11px] sm:text-sm font-semibold uppercase tracking-wider text-[#B2C6D0] mb-3.5">
                SOLUTIONS
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Retain Key Talent
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Onboard & Ramp Up
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Continuous Performance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Empower Managers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Grow & Plan Succession
                  </Link>
                </li>
                <li className="pt-0.5">
                  <Link
                    href="/platform"
                    className="inline-flex items-center gap-1 text-[#F29350] hover:text-[#FFA76D] font-medium transition-colors"
                  >
                    <span>All Solutions</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div> */}

            {/* PLATFORM */}
            {/* <div>
              <h3 className="text-[11px] sm:text-sm font-semibold uppercase tracking-wider text-[#B2C6D0] mb-3.5">
                PLATFORM
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Performance Management
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Performance Intelligence
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Manager Intelligence
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Talent & Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-[#F29350] hover:text-[#FFA76D] font-medium transition-colors"
                  >
                    Ask Claripa
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Integrations
                  </Link>
                </li>
                <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Security & Trust
                  </Link>
                </li>
              </ul>
            </div> */}

            {/* EXPLORE */}
            <div className="order-1 sm:order-none sm:col-span-2 xl:col-span-1">
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#fff] mb-2 sm:mb-3.5">
                Explore
              </h3>
              <ul className="text-sm sm:space-y-2 max-sm:[&_a]:inline-block max-sm:[&_a]:py-1.5">
                <li>
                  <Link
                    href="/about-us"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/platform"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Platform
                  </Link>
                </li> */}
                <li>
                  <Link
                    href="/careers"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/book-a-demo"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Book a Demo
                  </Link>
                </li>
              </ul>
            </div>

            {/* INSIGHTS */}
            <div className="order-3 sm:order-none sm:col-span-2 xl:col-span-1">
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#fff] mb-2 sm:mb-3.5">
                INSIGHTS
              </h3>
              <ul className="text-sm sm:space-y-2 max-sm:[&_a]:inline-block max-sm:[&_a]:py-1.5">
                <li>
                  <Link
                    href="/insight"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insight"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Case Studies
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/insight"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Reports & Guides
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insight"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Webinars
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insight"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    News
                  </Link>
                </li> */}
              </ul>
            </div>

          

            {/* POLICIES */}
            <div className="order-2 sm:order-none sm:col-span-2 xl:col-span-1">
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white mb-2 sm:mb-3.5">
                Policies
              </h3>
              <ul className="text-sm sm:space-y-2 max-sm:[&_a]:inline-block max-sm:[&_a]:py-1.5">
                <li>
                  <Link
                    href="/terms-of-use"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookie-policy"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar inside the Card (No horizontal divider line, flowing with breathing room) */}
          <div className="mt-8 sm:mt-12 lg:mt-16 flex flex-col xl:flex-row items-center justify-between gap-2 sm:gap-4 text-center text-xs sm:text-sm text-white/85">
            <p>© 2026 Claripa by HRT. All rights reserved.</p>

            <div className="flex items-center gap-4 md:gap-6">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-cookie-banner"))}
                className="hover:text-white transition-colors underline underline-offset-4 max-sm:py-2 cursor-pointer"
              >
                Cookie Settings
              </button>
              <a
                href="/sitemap.xml"
                className="hover:text-white transition-colors underline underline-offset-4 max-sm:py-2"
              >
                Sitemap
              </a>
            </div>

            <p className="text-white/80">
              Designed & Developed by{" "}
              <span className="text-white">TIC Global Services</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
