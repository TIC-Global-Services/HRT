import { HONEYPOT_FIELD } from "@/lib/submitForm";

export default function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <input name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
    </div>
  );
}
