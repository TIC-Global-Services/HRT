"use client";

import { useState } from "react";
import BlurText from "@/components/ui/BlurText";
import FormFooter from "@/components/shared/FormFooter";
import {
  formCardClass,
  formControlClass,
  formLabelClass,
} from "@/components/shared/formStyles";

export interface DemoFormProps {
  inquiries?: string[];
  onSubmitSuccess?: () => void;
}

const defaultInquiries = ["Demo", "Sales", "Support", "Partnerships"];

export default function DemoForm({
  inquiries = defaultInquiries,
}: DemoFormProps) {
  const [activeInquiry, setActiveInquiry] = useState(inquiries[0] || "Demo");

  return (
    <form
      className={formCardClass}
      action="mailto:sales@claripa.com"
      method="post"
      encType="text/plain"
    >
      <input name="Inquiry" type="hidden" value={activeInquiry} />
      <div className="flex items-start justify-between gap-4 mb-[26px]">
        <div>
          <span className="flex items-center gap-2 m-0 text-brand-orange font-geist-mono text-xs font-medium tracking-[0.02em] uppercase">
            YOUR DETAILS
          </span>
          <BlurText
            as="h2"
            text="Tell us a little about your team."
            trigger="load"
            delay={20}
            className="mt-2 text-[#254f5f] font-sora text-xl sm:text-2xl lg:text-[25px] font-medium tracking-[-0.04em]"
          />
        </div>
        {/* <span className="text-[#62737a] font-geist-mono text-[11px]">01 / 01</span> */}
      </div>

      <fieldset className="flex flex-wrap gap-1.5 mb-5 p-0 border-0">
        <legend className="w-full mb-2 text-[#002e40] text-sm font-medium font-sora">
          I’m interested in*
        </legend>
        {inquiries.map((inquiry) => (
          <button
            aria-pressed={activeInquiry === inquiry}
            className={`px-3.5 py-2 border rounded-full text-sm font-sora cursor-pointer transition-colors ${
              activeInquiry === inquiry
                ? "border-[#254f5f] bg-[#254f5f] text-white"
                : "border-[#e9edef] bg-white text-[#62737a] hover:border-[#cbd6da]"
            }`}
            key={inquiry}
            onClick={() => setActiveInquiry(inquiry)}
            type="button"
          >
            {inquiry}
          </button>
        ))}
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-3.5">
        <label className={formLabelClass}>
          First name*
          <input
            autoComplete="given-name"
            name="First name"
            placeholder="First name"
            required
            className={formControlClass}
          />
        </label>
        <label className={formLabelClass}>
          Last name*
          <input
            autoComplete="family-name"
            name="Last name"
            placeholder="Last name"
            required
            className={formControlClass}
          />
        </label>
        <label className={`sm:col-span-2 ${formLabelClass}`}>
          Work email*
          <input
            autoComplete="email"
            name="Work email"
            placeholder="name@company.com"
            required
            type="email"
            className={formControlClass}
          />
        </label>
        <label className={formLabelClass}>
          Phone*
          <input
            autoComplete="tel"
            name="Phone"
            placeholder="+91 00000 00000"
            required
            type="tel"
            className={formControlClass}
          />
        </label>
        <label className={formLabelClass}>
          Company*
          <input
            autoComplete="organization"
            name="Company"
            placeholder="Company name"
            required
            className={formControlClass}
          />
        </label>
        <label className={formLabelClass}>
          Company size*
          <select
            defaultValue=""
            name="Company size"
            required
            className={formControlClass}
          >
            <option disabled value="">
              Select
            </option>
            <option>1–50</option>
            <option>51–250</option>
            <option>251–1,000</option>
            <option>1,001–5,000</option>
            <option>5,000+</option>
          </select>
        </label>
        <label className={formLabelClass}>
          Country*
          <select
            defaultValue=""
            name="Country"
            required
            className={formControlClass}
          >
            <option disabled value="">
              Select country
            </option>
            <option>India</option>
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Other</option>
          </select>
        </label>
        <label className={`sm:col-span-2 ${formLabelClass}`}>
          Message
          <textarea
            name="Message"
            placeholder="Tell us about your teams and what you’d like to explore."
            rows={4}
            className={`${formControlClass} resize-y`}
          />
        </label>
      </div>

      <FormFooter submitText="Request demo" />
    </form>
  );
}
