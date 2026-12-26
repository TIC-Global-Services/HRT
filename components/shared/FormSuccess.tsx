"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { formCardClass } from "@/components/shared/formStyles";

export default function FormSuccess({ title, message }: { title: string; message: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // The form it replaces is taller, so on phones the panel could otherwise land off screen
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div ref={ref} tabIndex={-1} role="status" className={`${formCardClass} focus:outline-none`}>
      <CheckCircle2 aria-hidden="true" className="size-9 text-[#254f5f]" strokeWidth={1.5} />
      <h2 className="mt-4 text-[#254f5f] font-sora text-xl sm:text-2xl lg:text-[25px] font-medium tracking-[-0.04em]">
        {title}
      </h2>
      <p className="mt-2 text-[#62737a] font-sora text-base leading-relaxed">{message}</p>
    </div>
  );
}
