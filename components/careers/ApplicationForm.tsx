"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  UploadCloud,
  FileText,
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Home,
} from "lucide-react";
import { submitForm } from "@/lib/submitForm";

// 10MB maximum file size; keep in step with google-apps-script/Code.gs
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_FILE_EXTENSIONS = [".pdf", ".doc", ".docx"];

export const applicationFormSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full Name is required")
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name cannot exceed 100 characters"),
  email: z
    .string()
    .min(1, "Email Address is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Mobile Number is required")
    .min(7, "Please enter a valid contact number (at least 7 digits)"),
  location: z
    .string()
    .min(1, "Current Location is required")
    .min(2, "Please enter your current location (City / State / Country)"),
  resume: z
    .custom<File>(
      (val) => typeof window !== "undefined" && val instanceof File,
      { message: "Please upload your resume (PDF, DOC or DOCX)" }
    )
    .refine((file) => file && file.size <= MAX_FILE_SIZE, "Resume file size must be 10MB or less")
    .refine((file) => {
      if (!file) return false;
      const name = file.name.toLowerCase();
      return ACCEPTED_FILE_EXTENSIONS.some((ext) => name.endsWith(ext));
    }, "Allowed formats: PDF, DOC or DOCX"),
  linkedinUrl: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val || val.trim() === "") return true;
        try {
          const testUrl = val.startsWith("http://") || val.startsWith("https://") ? val : `https://${val}`;
          new URL(testUrl);
          return true;
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid URL" }
    ),
  additionalInfo: z.string().max(1200, "Additional information cannot exceed 1200 characters").optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must confirm and consent before submitting your profile.",
  }),
});

export type ApplicationFormValues = z.infer<typeof applicationFormSchema>;

const steps: { label: string; title: string; fields: (keyof ApplicationFormValues)[] }[] = [
  { label: "Personal", title: "Personal Information", fields: ["fullName", "email", "phone", "location"] },
  { label: "Resume", title: "Resume & Profile", fields: ["resume", "linkedinUrl", "additionalInfo"] },
  { label: "Submit", title: "Consent & Submission", fields: ["consent"] },
];

// Panels stay mounted and are only hidden, so typed values and the chosen file survive going back
const panelClass = (visible: boolean) =>
  visible ? "animate-in fade-in slide-in-from-right-4 duration-300 motion-reduce:animate-none" : "hidden";

function Stepper({ current, onSelect }: { current: number; onSelect: (step: number) => void }) {
  return (
    <ol className="mb-6 sm:mb-8 flex items-start">
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;

        return (
          <li key={step.label} className="relative flex flex-1 justify-center">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-[19px] right-[calc(50%+28px)] h-0.5 w-[calc(100%-56px)] overflow-hidden rounded-full bg-[#DCE3E6]"
              >
                <span
                  className={`block h-full origin-left bg-[#F8720C] transition-transform duration-500 ${
                    index <= current ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
            )}
            {/* Only finished steps can be revisited; moving forward goes through validation */}
            <button
              type="button"
              onClick={() => onSelect(index)}
              disabled={!done}
              aria-current={active ? "step" : undefined}
              className="flex flex-col items-center gap-2 enabled:cursor-pointer"
            >
              <span
                className={`flex size-10 items-center justify-center rounded-full border-2 font-geist-mono text-sm font-semibold transition-colors duration-300 ${
                  done
                    ? "border-[#F8720C] bg-[#F8720C] text-white"
                    : active
                    ? "border-[#F8720C] bg-white text-[#F8720C] ring-4 ring-[#F8720C]/15"
                    : "border-[#DCE3E6] bg-white text-[#8B9DA6]"
                }`}
              >
                {done ? <Check className="size-5" strokeWidth={2.5} /> : index + 1}
              </span>
              <span
                className={`font-geist-mono text-[11px] sm:text-xs font-semibold uppercase ${
                  active || done ? "text-[#002E40]" : "text-[#8B9DA6]"
                }`}
              >
                {step.label}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export default function ApplicationForm() {
  const [step, setStep] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedinUrl: "",
      additionalInfo: "",
      consent: false,
    },
    mode: "onBlur",
  });

  const handleFileChange = (file: File | null) => {
    setSelectedFile(file);
    if (file) {
      setValue("resume", file, { shouldValidate: true });
    } else {
      setValue("resume", undefined as unknown as File, { shouldValidate: true });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      handleFileChange(file);
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleFileChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const onSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const body = new FormData();
      body.set("fullName", data.fullName);
      body.set("email", data.email);
      body.set("phone", data.phone);
      body.set("location", data.location);
      body.set("linkedinUrl", data.linkedinUrl ?? "");
      body.set("additionalInfo", data.additionalInfo ?? "");
      body.set("consent", "on");
      body.set("resume", data.resume);
      await submitForm("careers", body);

      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "An unexpected error occurred while submitting. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const goToStep = (target: number) => {
    setStep(target);
    // Bring the stepper back into view if the previous panel left the page scrolled past it
    const top = topRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - 100, behavior: "smooth" });
  };

  const isLastStep = step === steps.length - 1;

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isLastStep) {
      // Enter key and the Continue button both land here
      if (await trigger(steps[step].fields, { shouldFocus: true })) goToStep(step + 1);
      return;
    }
    await handleSubmit(onSubmit, (invalid) => {
      const firstInvalid = steps.findIndex(({ fields }) => fields.some((field) => invalid[field]));
      if (firstInvalid >= 0) goToStep(firstInvalid);
    })();
  };

  const handleResetForm = () => {
    reset();
    setStep(0);
    setSelectedFile(null);
    setIsSubmitted(false);
    setSubmitError(null);
  };

  // SUCCESS STATE (Exact matching Image 3 + button to route to home page)
  if (isSubmitted) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-[#EEF6F0] border border-[#CDE3D5] rounded-[24px] p-7 sm:p-10 shadow-xs">
          <div className="flex items-start gap-3 sm:gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#1B5E20]/10 text-[#1B5E20] flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-sora text-2xl sm:text-3xl font-semibold text-[#14532D] tracking-tight leading-snug">
                Thank You for Connecting with HRT!
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#166534] font-medium mt-1">
                Your profile has been successfully submitted to our Talent Network.
              </p>
            </div>
          </div>

          <div className="pt-2 text-sm sm:text-base text-[#374151] font-sans leading-relaxed space-y-4">
            <p>
              We appreciate your interest in exploring career opportunities with us. Our team will review your
              profile and reach out if an opportunity aligns with your experience, skills and career aspirations.
            </p>
            <p className="font-semibold text-[#1F2937]">
              Stay connected. Your next opportunity could begin here.
            </p>
          </div>

          {/* Action Button: Route to Home Page as requested */}
          <div className="pt-8 sm:pt-9 border-t border-[#D5E8DB] mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#1C4E5B] hover:bg-[#143B45] text-white font-geist-mono text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all shadow-xs hover:shadow cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-[#B8D7C2] hover:border-[#1C4E5B] text-[#1C4E5B] font-geist-mono text-xs sm:text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer"
            >
              Submit Another Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ACTIVE APPLICATION FORM (Matching Image 1 & Image 2)
  return (
    <div ref={topRef} className="w-full max-w-3xl mx-auto px-4 sm:px-6">
      {submitError && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
          <span>{submitError}</span>
        </div>
      )}

      <Stepper current={step} onSelect={goToStep} />

      <form
        onSubmit={handleFormSubmit}
        className="bg-white rounded-[28px] border border-[#E3E8EA] p-6 sm:p-9 shadow-[0_18px_50px_-24px_rgba(0,46,64,0.18)] overflow-hidden"
        noValidate
      >
        <div className={panelClass(step === 0)}>
          <div className="mb-5">
            <h2 className="font-sora text-lg sm:text-xl font-bold text-[#111827] tracking-tight">
              {steps[0].title}
            </h2>
            <p className="font-sans text-sm text-[#6B7280] mt-1">
              Tell us a little about yourself.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="block font-sans text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Full Name <span className="text-[#F8720C] font-bold">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                {...register("fullName")}
                className={`w-full px-4 py-3 rounded-xl border bg-[#FBFBFA] focus:bg-white text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.fullName
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-gray-300 focus:border-[#1C4E5B] focus:ring-[#1C4E5B]/15"
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-600 font-sans">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="block font-sans text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Email Address <span className="text-[#F8720C] font-bold">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                {...register("email")}
                className={`w-full px-4 py-3 rounded-xl border bg-[#FBFBFA] focus:bg-white text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-gray-300 focus:border-[#1C4E5B] focus:ring-[#1C4E5B]/15"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600 font-sans">{errors.email.message}</p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label
                htmlFor="phone"
                className="block font-sans text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Mobile Number <span className="text-[#F8720C] font-bold">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="Enter your contact number"
                {...register("phone")}
                className={`w-full px-4 py-3 rounded-xl border bg-[#FBFBFA] focus:bg-white text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.phone
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-gray-300 focus:border-[#1C4E5B] focus:ring-[#1C4E5B]/15"
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600 font-sans">{errors.phone.message}</p>
              )}
            </div>

            {/* Current Location */}
            <div>
              <label
                htmlFor="location"
                className="block font-sans text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Current Location <span className="text-[#F8720C] font-bold">*</span>
              </label>
              <input
                id="location"
                type="text"
                placeholder="City / State / Country"
                {...register("location")}
                className={`w-full px-4 py-3 rounded-xl border bg-[#FBFBFA] focus:bg-white text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.location
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-gray-300 focus:border-[#1C4E5B] focus:ring-[#1C4E5B]/15"
                }`}
              />
              {errors.location && (
                <p className="mt-1 text-xs text-red-600 font-sans">{errors.location.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className={panelClass(step === 1)}>
          <div className="mb-5">
            <h2 className="font-sora text-lg sm:text-xl font-bold text-[#111827] tracking-tight">
              {steps[1].title}
            </h2>
          </div>

          <div className="space-y-5">
            {/* Upload Your Resume */}
            <div>
              <label className="block font-sans text-sm font-semibold text-[#1F2937] mb-1.5">
                Upload Your Resume <span className="text-[#F8720C] font-bold">*</span>
              </label>

              {/* Hidden native input */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                  handleFileChange(file);
                }}
                className="hidden"
                id="resume-file-input"
              />

              {/* Dashed Dropzone */}
              {!selectedFile ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`w-full border-2 border-dashed rounded-xl py-7 sm:py-8 px-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                    isDragging
                      ? "border-[#1C4E5B] bg-[#F0F7F9]"
                      : errors.resume
                      ? "border-red-300 bg-red-50/30 hover:bg-red-50/50"
                      : "border-gray-300 hover:border-gray-400 bg-[#FAFAFA] hover:bg-[#F5F5F5]"
                  }`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  aria-label="Upload your resume file"
                >
                  <UploadCloud className="w-8 h-8 text-gray-500 mb-2 stroke-[1.5]" />
                  <p className="font-sans text-sm font-semibold text-[#111827]">
                    Upload Resume / CV
                  </p>
                  <p className="font-sans text-xs text-[#6B7280] mt-0.5">
                    PDF, DOC or DOCX, up to 10MB
                  </p>
                </div>
              ) : (
                /* Selected File Pill */
                <div className="w-full border border-gray-200 rounded-xl p-4 bg-[#F8FAFC] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#1C4E5B]/10 text-[#1C4E5B] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-medium text-[#111827] truncate">
                        {selectedFile.name}
                      </p>
                      <p className="font-sans text-xs text-[#6B7280]">
                        {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-geist-mono font-medium text-[#1C4E5B] hover:underline px-2 py-1"
                    >
                      Change
                    </button>
                    <button
                      type="button"
                      onClick={removeFile}
                      aria-label="Remove uploaded file"
                      className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {errors.resume && (
                <p className="mt-1.5 text-xs text-red-600 font-sans">
                  {typeof errors.resume.message === "string" ? errors.resume.message : "Please upload your resume"}
                </p>
              )}
            </div>

            {/* LinkedIn Profile */}
            <div>
              <label
                htmlFor="linkedinUrl"
                className="block font-sans text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                LinkedIn Profile
              </label>
              <input
                id="linkedinUrl"
                type="url"
                placeholder="Paste your LinkedIn profile URL"
                {...register("linkedinUrl")}
                className={`w-full px-4 py-3 rounded-xl border bg-[#FBFBFA] focus:bg-white text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.linkedinUrl
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-gray-300 focus:border-[#1C4E5B] focus:ring-[#1C4E5B]/15"
                }`}
              />
              {errors.linkedinUrl && (
                <p className="mt-1 text-xs text-red-600 font-sans">{errors.linkedinUrl.message}</p>
              )}
            </div>

            {/* Additional Information (Optional) */}
            <div>
              <label
                htmlFor="additionalInfo"
                className="block font-sans text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Additional Information (Optional)
              </label>
              <textarea
                id="additionalInfo"
                rows={3}
                placeholder="Anything else you would like us to know about your profile or career interests?"
                {...register("additionalInfo")}
                className={`w-full px-4 py-3 rounded-xl border bg-[#FBFBFA] focus:bg-white text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all resize-y ${
                  errors.additionalInfo
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-gray-300 focus:border-[#1C4E5B] focus:ring-[#1C4E5B]/15"
                }`}
              />
              {errors.additionalInfo && (
                <p className="mt-1 text-xs text-red-600 font-sans">{errors.additionalInfo.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className={panelClass(step === 2)}>
          <div className="mb-4">
            <h2 className="font-sora text-lg sm:text-xl font-bold text-[#111827] tracking-tight">
              {steps[2].title}
            </h2>
            <p className="font-sans text-sm text-[#4B5563] mt-1">
              Before submitting, candidates should confirm the following:
            </p>
          </div>

          <div className="pt-2">
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-[#1C4E5B] focus:ring-[#1C4E5B] cursor-pointer"
              />
              <span className="font-sans text-xs sm:text-sm text-[#374151] leading-relaxed">
                I consent to HRT Consulting retaining my information and resume for consideration for current
                and future employment opportunities, and contacting me regarding roles that may match my profile.
              </span>
            </label>
            {errors.consent && (
              <p className="mt-2 text-xs text-red-600 font-sans font-medium pl-7">
                {errors.consent.message}
              </p>
            )}
          </div>
        </div>

        {/* Step navigation */}
        <div className="pt-6 border-t border-gray-100 mt-7 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
          {step === 0 ? (
            <Link
              href="/"
              className="text-xs font-geist-mono text-[#62737A] hover:text-[#142938] uppercase text-center transition-colors"
            >
              Cancel & Return Home
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => goToStep(step - 1)}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#D5DCDD] text-[#254F5F] hover:border-[#254F5F] font-geist-mono text-xs sm:text-sm font-semibold uppercase transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#1C4E5B] hover:bg-[#143B45] disabled:bg-gray-400 text-white font-geist-mono text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all shadow-xs hover:shadow active:scale-[0.99] cursor-pointer disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>{isLastStep ? "Submit Profile" : "Continue"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
