"use client";

import { useState, type FormEvent } from "react";
import { submitForm, type FormName } from "@/lib/submitForm";

export function useFormSubmit(form: FormName) {
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "pending") return;
    const data = new FormData(event.currentTarget);
    setStatus("pending");
    setError(null);
    try {
      await submitForm(form, data);
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
      setStatus("idle");
    }
  };

  return { onSubmit, error, pending: status === "pending", success: status === "success" };
}
