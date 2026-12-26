import BlurText from "@/components/ui/BlurText";
import FormFooter from "@/components/shared/FormFooter";
import {
  formCardClass,
  formControlClass,
  formLabelClass,
} from "@/components/shared/formStyles";

export default function ContactForm() {
  return (
    <form
      className={formCardClass}
      action="mailto:sales@claripa.com?subject=Contact%20enquiry"
      method="post"
      encType="text/plain"
    >
      <div className="mb-[26px]">
        <span className="flex items-center gap-2 m-0 text-brand-orange font-geist-mono text-xs font-medium tracking-[0.02em] uppercase">
          SEND A MESSAGE
        </span>
        <BlurText
          as="h2"
          text="How can we help?"
          trigger="load"
          delay={20}
          className="mt-2 text-[#254f5f] font-sora text-xl sm:text-2xl lg:text-[25px] font-medium tracking-[-0.04em]"
        />
      </div>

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
        <label className={formLabelClass}>
          Email*
          <input
            autoComplete="email"
            name="Email"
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
        <label className={`sm:col-span-2 ${formLabelClass}`}>
          Message (optional)
          <textarea
            name="Message"
            placeholder="How can we help you?"
            rows={4}
            className={`${formControlClass} resize-y`}
          />
        </label>
      </div>

      <FormFooter submitText="Send message" />
    </form>
  );
}
