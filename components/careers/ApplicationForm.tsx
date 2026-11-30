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
  ArrowRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Home,
} from "lucide-react";

// 10MB maximum file size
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
    .refine((file) => file && file.size <= MAX_FILE_SIZE, "Resume file size must be less than 10MB")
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

export default function ApplicationForm() {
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
      // Simulate submission network delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log("Profile submitted successfully:", {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        location: data.location,
        resume: selectedFile?.name,
        linkedinUrl: data.linkedinUrl,
        consent: data.consent,
      });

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

  const handleResetForm = () => {
    reset();
    setSelectedFile(null);
    setIsSubmitted(false);
    setSubmitError(null);
  };

  // SUCCESS STATE (Exact matching Image 3 + button to route to home page)
  if (isSubmitted) {
    return (
      <div className="w-full max-w-3xl mx-auto py-10 px-4 sm:px-6 animate-in fade-in zoom-in-95 duration-300">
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
    <div className="w-full max-w-3xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
      {submitError && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8" noValidate>
        {/* =========================================================================
            CARD 1: 1. Personal Information (Matching Image 1)
            ========================================================================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 shadow-xs">
          <div className="mb-5">
            <h2 className="font-sora text-lg sm:text-xl font-bold text-[#111827] tracking-tight">
              1. Personal Information
            </h2>
            <p className="font-sans text-sm text-[#6B7280] mt-1">
              Tell us a little about yourself.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-5">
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
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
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
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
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
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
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
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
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

        {/* =========================================================================
            CARD 2: 4. Resume & Profile (Matching Image 2)
            ========================================================================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 shadow-xs">
          <div className="mb-5">
            <h2 className="font-sora text-lg sm:text-xl font-bold text-[#111827] tracking-tight">
              4. Resume & Profile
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
                    PDF, DOC or DOCX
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
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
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
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all resize-y ${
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

        {/* =========================================================================
            CARD 3: 5. Consent & Submission (Matching Image 2)
            ========================================================================= */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 shadow-xs">
          <div className="mb-4">
            <h2 className="font-sora text-lg sm:text-xl font-bold text-[#111827] tracking-tight">
              5. Consent & Submission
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

          {/* Form Action Buttons */}
          <div className="pt-6 sm:pt-8 border-t border-gray-100 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                  <span>Submit Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <Link
              href="/"
              className="text-xs font-geist-mono text-[#62737A] hover:text-[#142938] uppercase tracking-wider text-center sm:text-right transition-colors"
            >
              Cancel & Return Home
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
