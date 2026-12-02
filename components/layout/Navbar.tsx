"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

interface NavDropdownItem {
  title: string;
  description?: string;
  href: string;
  icon?: React.ReactNode;
}

interface NavItem {
  label: string;
  href?: string;
  children?: NavDropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: "Solutions",
    href: "/solution-hub",
    // children: [
    //   {
    //     title: "align goals and improve performance",
    //     // description: "Explore all people intelligence and decision solutions",
    //     href: "/solution-details/align-goals-and-improve-performance",
    //     // icon: <Users className="w-4 h-4 text-[#F06A25]" />,
    //   },
    //   {
    //     title: "track tasks and execution",
    //     href: "/solution-details/track-tasks-and-execution",
    //   },
    //   {
    //     title: "support employee development",
    //     href: "/solution-details/support-employee-development",
    //   },
    //   {
    //     title: "empower managers",
    //     href: "/solution-details/empower-managers",
    //   },
    //   {
    //     title: "gain workforce performance insights",
    //     href: "/solution-details/gain-workforce-performance-insights",
    //   },
    //   {
    //     title: "improve performance by development",
    //     href: "/solution-details/improve-performance-by-development",
    //   },
    // ],
  },
  {
    label: "Platform",
    href: "/platform",
    children: [
      // {
      //   title: "Platform Overview",
      //   description: "Connect workforce data with real-time decision intelligence",
      //   href: "/platform",
      //   icon: <Cpu className="w-4 h-4 text-[#1C4E5B]" />,
      // },
      // {
      //   title: "AI Signal Engine",
      //   description: "Machine learning models designed specifically for HR analytics",
      //   href: "/platform",
      //   icon: <Sparkles className="w-4 h-4 text-[#F06A25]" />,
      // },
      // {
      //   title: "Enterprise Security",
      //   description: "SOC 2 Type II certified, GDPR compliant, enterprise grade",
      //   href: "/platform",
      //   icon: <Shield className="w-4 h-4 text-[#1C4E5B]" />,
      // },
    ],
  },
  {
    label: "Insights",
    href: "/insight",
    children: [
      // {
      //   title: "Insights & Research",
      //   description: "Articles, benchmarks and methodologies for people leaders",
      //   href: "/insight",
      //   icon: <FileText className="w-4 h-4 text-[#1C4E5B]" />,
      // },
      // {
      //   title: "Workforce Trends 2026",
      //   description: "Key findings from over 500,000 workforce performance points",
      //   href: "/insight",
      //   icon: <BarChart3 className="w-4 h-4 text-[#F06A25]" />,
      // },
    ],
  },
  {
    label: "About Us",
    href: "/about-us",
  },
  {
    label: "Contact Us",
    href: "/contact-us",
  },
];

const Navabar: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prevPathnameRef = useRef(pathname);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    }
  }, [pathname]);

  const handleMouseEnter = (label: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          isHome
            ? scrolled || mobileMenuOpen
              ? "bg-white/95 backdrop-blur-md border-b border-[#EAE6DF] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
              : "bg-white/80 backdrop-blur-md border-b border-transparent"
            : scrolled || mobileMenuOpen
              ? "bg-[#F7F6F3]/95 backdrop-blur-md border-b border-[#EAE6DF] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
              : "bg-[#F7F6F3]/80 backdrop-blur-md border-b border-transparent"
        }`}
      >
      {/* 1. Top Announcement Bar */}
      {/* <div
        className={`w-full transition-colors font-sora duration-200 ${
          isHome
            ? "border-b border-[#EAE6DF] bg-white/40"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <AnnouncementBar
            badgeText="New"
            text="Claripa AI: The future of people decisions is here"
            href="/platform"
          />
        </div>
      </div> */}

      {/* 2. Main Navigation Bar */}
      <nav
        className="w-full transition-all font-geist-mono duration-200 py-3.5 bg-transparent border-none shadow-none"
      >
        <div className="px-4 sm:px-6 lg:px-[5%] flex items-center justify-between">
          {/* Brand Logo (transitions to glowing Home pill on hover) */}
          <Link
            href="/"
            className="relative flex items-center gap-2 group shrink-0 rounded-[10px] focus-visible:outline-none"
            aria-label="Claripa - Home"
          >
            <div className="relative h-7 sm:h-11 w-auto aspect-[3.57/1]">
              {/* Default Claripa Logo */}
              <Image
                src="/claripa_logo.png"
                alt="Claripa Logo"
                fill
                priority
                sizes="(max-width: 768px) 130px, 160px"
                className="object-cover transition-all duration-300 group-hover:opacity-0 group-hover:scale-95 group-focus-visible:opacity-0 group-focus-visible:scale-95"
              />

              {/* Outer Blue Glow Halo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[14px] bg-gradient-to-r from-[#0095D9] via-[#34B6EC] to-[#87D6F8] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-75 group-focus-visible:opacity-75"
              />

              {/* Hover State: Blue Gradient Pill + Glowing White Home Icon */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[10px] bg-gradient-to-r from-[#0095D9] via-[#34B6EC] to-[#87D6F8] opacity-0 scale-95 shadow-[0_0_20px_rgba(0,149,217,0.55),0_0_32px_rgba(135,214,248,0.45)] transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 sm:h-6 sm:w-6 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] transition-transform duration-300 group-hover:scale-110"
                >
                  <path d="M12 3.172a1 1 0 0 1 .68.267l8.25 7.625a.75.75 0 0 1-.51 1.301H19v7.135A1.5 1.5 0 0 1 17.5 21h-3.25a.5.5 0 0 1-.5-.5v-5a.75.75 0 0 0-.75-.75h-2a.75.75 0 0 0-.75.75v5a.5.5 0 0 1-.5.5H6.5A1.5 1.5 0 0 1 5 19.5v-7.135H3.58a.75.75 0 0 1-.51-1.301l8.25-7.625A1 1 0 0 1 12 3.172Z" />
                </svg>
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isDropdownOpen = activeDropdown === item.label;

              if (!hasChildren) {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    className={`text-[14px]  font-medium tracking-tight transition-colors duration-150 ${isActive
                        ? "text-slate-950 font-semibold"
                        : "text-slate-700 hover:text-slate-950"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative flex items-center"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setActiveDropdown(null)}
                      className={`inline-flex items-center gap-1 text-[14px] font-medium tracking-tight transition-colors duration-150 py-1.5 ${
                        pathname === item.href || isDropdownOpen
                          ? "text-slate-950 font-semibold"
                          : "text-slate-700 hover:text-slate-950"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180 text-slate-900" : ""
                        }`}
                      />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(isDropdownOpen ? null : item.label)}
                      className={`inline-flex items-center gap-1 text-[14px] font-medium tracking-tight transition-colors duration-150 py-1.5 ${
                        isDropdownOpen
                          ? "text-slate-950 font-semibold"
                          : "text-slate-700 hover:text-slate-950"
                      }`}
                      aria-expanded={isDropdownOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180 text-slate-900" : ""
                        }`}
                      />
                    </button>
                  )}

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-80 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-xl p-6 z-50 animate-in fade-in-50 zoom-in-95 duration-150"
                      role="menu"
                    >
                      <div className="space-y-4">
                        {item.children?.map((sub) => (
                          <Link
                            key={sub.title}
                            href={sub.href}
                            role="menuitem"
                            onClick={() => setActiveDropdown(null)}
                            className="flex items-start p-0 rounded-xl transition-colors group/item"
                          >
                            {/* <div className="p-2 rounded-lg bg-slate-100 group-hover/item:bg-white group-hover/item:shadow-xs transition-all shrink-0 mt-0.5">
                              {sub.icon}
                            </div> */}
                            <div>
                              <div className="text-[14px] font-semibold text-black capitalize group-hover/item:text-[#F8780C] transition-colors flex items-center gap-1">
                                {sub.title}
                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                              </div>
                              {sub.description && (
                                <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                  {sub.description}
                                </p>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Action Items matching Image 1 */}
          <div className="hidden  font-sans lg:flex items-center gap-5">
            {/* <Link
              href="/contact-us"
              className="text-xs md:text-sm font-geist-mono font-medium tracking-tight text-slate-700 hover:text-slate-950 uppercase transition-colors px-2 py-1"
            >
              LOGIN
            </Link> */}
            <Link
              href="/contact-us"
              className="items-center font-geist-mono bg-[#254F5F] hover:bg-[#143B45] text-white text-xs md:text-sm font-medium uppercase px-6 py-2.5 rounded-full transition-all duration-200 shadow-xs hover:shadow active:scale-95 tracking-tight"
            >
              BOOK A DEMO
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/contact-us"
              className="bg-[#254F5F] text-white text-[11px] font-geist-mono font-semibold tracking-wider uppercase px-4 py-2 rounded-full"
            >
              BOOK A DEMO
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-t border-slate-200 px-5 py-6 space-y-4 max-h-[calc(100vh-68px)] sm:max-h-[calc(100vh-72px)] overflow-y-auto animate-in slide-in-from-top-4 duration-200 shadow-xl ${
              isHome ? "bg-white/95 backdrop-blur-xl" : "bg-[#F7F6F3]"
            }`}
          >
            <div className="space-y-2">
              {navItems.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isExpanded = expandedMobileSection === item.label;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href || "/"}
                      className="block py-2.5 text-base font-medium text-slate-800 hover:text-[#1C4E5B]"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="border-b border-slate-100 pb-2">
                    <div className="flex items-center justify-between w-full py-2">
                      {item.href ? (
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-base font-medium text-slate-800 hover:text-[#1C4E5B] flex-1"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="text-base font-medium text-slate-800 flex-1">
                          {item.label}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileSection(isExpanded ? null : item.label)
                        }
                        className="p-2 -mr-2 text-slate-500 hover:text-slate-900 focus:outline-hidden"
                        aria-label={`Toggle ${item.label} sub-menu`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="pl-3 mt-1 space-y-2">
                        {item.children?.map((sub) => (
                          <Link
                            key={sub.title}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 capitalize"
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
              {/* <Link
                href="/contact-us"
                className="w-full text-center py-2.5 text-sm font-semibold uppercase tracking-wider text-slate-700 hover:text-slate-950 border border-slate-200 rounded-full"
              >
                LOGIN
              </Link> */}
              <Link
                href="/contact-us"
                className="w-full text-center py-3 bg-[#254F5F] text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-sm"
              >
                BOOK A DEMO
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
    {/* Spacer to preserve layout flow beneath fixed header */}
    <div className="h-[68px] sm:h-[72px] w-full shrink-0" aria-hidden="true" />
  </>
);
};

export default Navabar;
