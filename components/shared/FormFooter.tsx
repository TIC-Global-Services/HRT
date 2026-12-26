import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import HoneypotField from "@/components/shared/HoneypotField";

export interface FormFooterProps {
  submitText: string;
  pending: boolean;
  error: string | null;
}

export default function FormFooter({ submitText, pending, error }: FormFooterProps) {
  return (
    <>
      <HoneypotField />
      <label className="flex items-start gap-2.5 my-4 text-[#62737a] text-sm leading-normal font-sora cursor-pointer">
        <input
          name="consent"
          required
          type="checkbox"
          className="mt-1 accent-[#254f5f]"
        />
        <span>
          I agree to the{" "}
          <Link href="/privacy-policy" className="text-[#254f5f] underline">
            Privacy Policy
          </Link>{" "}
          and to be contacted by Claripa.
        </span>
      </label>

      {error && (
        <p role="alert" className="mb-4 text-sm font-sora text-red-700">
          {error}
        </p>
      )}

      <button
        disabled={pending}
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 rounded-full border border-[#254F5F] bg-[#254F5F] text-white font-geist-mono text-sm font-medium tracking-tight uppercase hover:bg-[#174453] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer disabled:pointer-events-none disabled:opacity-70"
        type="submit"
      >
        {pending ? "Sending…" : submitText}
        {pending ? (
          <Loader2 aria-hidden="true" size={17} className="animate-spin" />
        ) : (
          <ArrowUpRight aria-hidden="true" size={17} />
        )}
      </button>
      <p className="mt-3 text-[#62737a] font-geist-mono text-xs text-center uppercase">
        We reply within one business day · No spam
      </p>
    </>
  );
}
