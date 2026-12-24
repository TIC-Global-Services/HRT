"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import BlurText from "@/components/ui/BlurText";
import { cn } from "@/lib/utils";

const securityControls = [
  "Standard Encryption",
  "RBAC",
  "Audit Logs",
  "Permission & Hierarchy Control",
];

function SystemPill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-[#FBE3D4] bg-[#FFF4ED] px-5 py-3 text-center font-geist-mono text-[13px] font-medium text-[#002E40] sm:text-sm">
      {children}
    </span>
  );
}

// Dashed line with a glowing pulse that travels toward the Claripa mark.
function GlowLine({ upward = false }: { upward?: boolean }) {
  return (
    <div aria-hidden="true" className="relative h-16 w-4 overflow-hidden sm:h-[72px]">
      <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,#94A6AE_0_6px,transparent_6px_11px)]" />
      <span
        className={cn(
          "absolute left-1/2 top-0 h-8 w-0.5 -translate-x-1/2 rounded-full from-transparent via-[#F8720C] to-[#FFB066] shadow-[0_0_10px_3px_rgba(248,114,12,0.55)] motion-reduce:hidden",
          upward
            ? "animate-[signal-up_1.8s_ease-in-out_infinite] bg-gradient-to-t"
            : "animate-[signal-down_1.8s_ease-in-out_infinite] bg-gradient-to-b"
        )}
      />
    </div>
  );
}

function IntegrationsVisual() {
  return (
    <div className="flex flex-col items-center">
      <SystemPill>HR Information Systems</SystemPill>
      <GlowLine />
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-[#F8720C]/25 blur-xl animate-[signal-glow_1.8s_ease-in-out_infinite] motion-reduce:animate-none"
        />
        <Image
          src="/claripa-queen-transparent.png"
          alt="Claripa"
          width={50}
          height={95}
          className="relative h-[76px] w-auto object-contain"
        />
      </div>
      <GlowLine upward />
      <SystemPill>Task Management Systems</SystemPill>
    </div>
  );
}

function ComplianceVisual() {
  return (
    <div className="flex w-full items-center justify-center gap-4 sm:gap-6">
      {/* The ISO lettering is cut out of the artwork (made for the dark footer),
          so a dark disc behind the centre keeps it readable here. */}
      <div className="relative w-[46%] max-w-[180px]">
        <span aria-hidden="true" className="absolute inset-[22%] rounded-full bg-[#0B1F27]" />
        <Image
          src="/iso-footer.png"
          alt="ISO 27001 complied"
          width={400}
          height={400}
          sizes="180px"
          className="relative h-auto w-full"
        />
      </div>
      <Image
        src="/dpdp.png"
        alt="Digital Personal Data Protection complied"
        width={400}
        height={400}
        sizes="180px"
        className="h-auto w-[46%] max-w-[180px] object-contain"
      />
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="flex flex-col items-center gap-7">
      <svg
        aria-hidden="true"
        viewBox="0 0 160 200"
        fill="none"
        stroke="#254F5F"
        strokeWidth="1.75"
        strokeLinejoin="round"
        className="h-44 w-auto sm:h-48"
      >
        <path
          d="M80 4C98 18 122 30 152 33c5 1 8 4 8 9v70c0 40-34 68-80 84C34 180 0 152 0 112V42c0-5 3-8 8-9C38 30 62 18 80 4Z"
          transform="translate(4 2) scale(0.95)"
          fill="#FFFFFF"
        />
        <path d="M58 92V76a22 22 0 0 1 44 0v16" strokeWidth="9" />
        <path d="M58 92V76a22 22 0 0 1 44 0v16" stroke="#F1F4F5" strokeWidth="6" />
        <rect x="46" y="90" width="68" height="52" rx="6" fill="#FFF4ED" />
        <circle cx="80" cy="112" r="6" fill="#F8720C" stroke="none" />
        <path d="M80 114v12" stroke="#F8720C" strokeWidth="4" strokeLinecap="round" />
      </svg>

      <ul className="flex flex-wrap justify-center gap-2">
        {securityControls.map((control) => (
          <li
            key={control}
            className="rounded-lg border border-[#EAE6DF] bg-white px-3 py-1.5 font-geist-mono text-[11px] font-medium text-[#254F5F] sm:text-xs"
          >
            {control}
          </li>
        ))}
      </ul>
    </div>
  );
}

const pillars = [
  {
    title: "Connects with your systems",
    description:
      "Claripa works with your HR information systems and task management systems, so people and work data stay together.",
    visual: <IntegrationsVisual />,
  },
  {
    title: "ISO 27001 and DPDP complied",
    description:
      "Information security management and digital personal data protection standards, applied to your workforce data.",
    visual: <ComplianceVisual />,
  },
  {
    title: "Access controlled at every level",
    description:
      "Standard encryption, company email and password login, role-based access, audit logs and hierarchy-based permissions.",
    visual: <SecurityVisual />,
  },
];

export default function IntegrationsTrust() {
  return (
    <section
      id="integrations"
      aria-label="Integrations and Security"
      className="relative w-full overflow-hidden px-[5%] py-16 sm:py-20 lg:py-24"
    >
      <style>{`
        @keyframes signal-down {
          0% { translate: 0 -100%; }
          100% { translate: 0 260%; }
        }
        @keyframes signal-up {
          0% { translate: 0 260%; }
          100% { translate: 0 -100%; }
        }
        @keyframes signal-glow {
          0%, 100% { opacity: 0.35; scale: 0.85; }
          55% { opacity: 1; scale: 1.15; }
        }
      `}</style>

      <div className="w-full">
        <div className="mb-10 grid gap-4 sm:mb-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-3 font-geist-mono text-xs font-medium uppercase tracking-tight text-brand-orange sm:text-sm">
              Integrations, Security & Trust
            </div>
            <BlurText
              as="h2"
              delay={20}
              text="Connected, compliant and secure by design"
              className="max-w-xl font-sora text-[28px] font-normal leading-[1.15] tracking-[-0.035em] text-[#254F5F] sm:text-4xl lg:text-[42px]"
            />
          </div>
          <BlurText
            as="p"
            delay={20}
            text="Claripa fits into the systems you already use and keeps workforce information protected, with clear control over who can see what."
            className="max-w-xl font-sora text-sm leading-[1.5] text-[#62737A] sm:text-base lg:justify-self-end lg:pt-9"
          />
        </div>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="flex flex-col">
              <div className="flex min-h-[380px] items-center justify-center rounded-3xl border border-[#EAE6DF] bg-[#FBFAF7] p-6 sm:min-h-[420px]">
                {pillar.visual}
              </div>
              <h3 className="mt-6 font-sora text-lg font-medium tracking-[-0.02em] text-[#002E40] sm:text-xl">
                {pillar.title}
              </h3>
              <p className="mt-2 font-sora text-sm leading-[1.55] text-[#62737A]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
