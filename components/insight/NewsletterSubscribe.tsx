"use client";

import { ArrowUpRight, Loader2, Mail } from "lucide-react";
import HoneypotField from "@/components/shared/HoneypotField";
import BlurText from "@/components/ui/BlurText";
import { useFormSubmit } from "@/hooks/useFormSubmit";

export interface NewsletterSubscribeProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
}

export default function NewsletterSubscribe({
  eyebrow = "SIGN ME UP",
  title = "Want daily updates ?",
  description = "Short, practical and written for busy leaders. No spam. Unsubscribe anytime.",
  placeholder = "Add work email",
  buttonText = "Subscribe",
}: NewsletterSubscribeProps) {
  const { onSubmit, error, pending, success } = useFormSubmit("newsletter");

  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div className="w-[min(1200px,calc(100%-32px))] sm:w-[min(1200px,calc(100%-48px))] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 bg-white p-6 sm:p-8 md:p-10 lg:p-12 rounded-[24px] sm:rounded-[30px] border border-[#E3E8EA] shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
        <div className="max-w-xl">
          <p className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 bg-[#F8780C] rounded-full" />
            <span className="text-xs sm:text-sm text-[#F8780C] font-mono uppercase tracking-wider font-semibold">
              {eyebrow}
            </span>
          </p>
          <BlurText
            as="h2"
            text={title}
            delay={20}
            className="my-2 text-[#001F1F] font-sora text-2xl sm:text-3xl lg:text-[32px] font-medium tracking-tight leading-[1.2]"
          />
          <BlurText
            as="p"
            text={description}
            delay={20}
            className="m-0 text-[#62737A] font-sora text-sm sm:text-base leading-relaxed"
          />
        </div>
        <form
          className="w-full lg:w-[480px] lg:shrink-0"
          method="post"
          onSubmit={onSubmit}
        >
          <HoneypotField />
          <label className="sr-only" htmlFor="insights-email">
            Email address
          </label>
          {/* One pill on wider screens; input and button stack on phones. */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:border sm:border-[#dbe1e3] sm:bg-white sm:p-1 sm:transition sm:focus-within:border-[#254F5F]">
            <div className="flex h-11.5 min-w-0 shrink-0 items-center sm:flex-1 sm:shrink gap-2.5 rounded-full border border-[#dbe1e3] bg-white px-4 focus-within:border-[#254F5F] sm:h-9 sm:border-0 sm:bg-transparent sm:pr-2">
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8B9DA6]" />
              <input
                id="insights-email"
                name="email"
                placeholder={placeholder}
                required
                type="email"
                autoComplete="email"
                className="h-full w-full min-w-0 bg-transparent font-sora text-[13px] text-[#002E40] placeholder:text-[#8B9DA6] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={pending || success}
              className="inline-flex h-11.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#002e40] px-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white shadow-xs transition-colors hover:bg-[#174453] disabled:pointer-events-none disabled:opacity-70 sm:h-9 sm:text-[11px]"
            >
              <span>{success ? "Subscribed" : pending ? "Sending…" : buttonText}</span>
              {pending ? (
                <Loader2 aria-hidden="true" className="h-4 w-4 shrink-0 animate-spin" />
              ) : (
                !success && <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              )}
            </button>
          </div>
          <p
            role="status"
            className={`font-sora text-sm sm:px-4 ${error ? "text-red-700" : "text-[#254f5f]"} ${
              error || success ? "mt-3" : ""
            }`}
          >
            {error ?? (success && "You’re on the list. Thanks for subscribing.")}
          </p>
        </form>
      </div>
    </section>
  );
}
