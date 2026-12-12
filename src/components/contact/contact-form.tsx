"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .trim(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email is too long")
    .trim(),
  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters")
    .max(200, "Subject is too long")
    .trim(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message is too long")
    .trim(),
});

type ContactFormData = z.infer<typeof contactSchema>;

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Failed to send message");
      }

      setStatus("success");
      reset();

      // Reset success state after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-muted">
          <CheckCircle size={28} className="text-emerald" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-text-primary">
          Message Sent!
        </h3>
        <p className="mt-2 text-sm text-text-muted">
          Thank you for reaching out. I&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Error banner */}
      {status === "error" && (
        <div className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/5 p-4">
          <AlertCircle size={18} className="shrink-0 text-red-400" />
          <p className="text-sm text-red-400">{errorMessage}</p>
        </div>
      )}

      {/* Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-medium text-text-secondary"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          className={cn(
            "w-full rounded-lg border bg-surface/50 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-emerald focus:outline-none focus:ring-1 focus:ring-emerald",
            errors.name ? "border-red-500" : "border-border-subtle"
          )}
          {...register("name")}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-medium text-text-secondary"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="your@email.com"
          className={cn(
            "w-full rounded-lg border bg-surface/50 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-emerald focus:outline-none focus:ring-1 focus:ring-emerald",
            errors.email ? "border-red-500" : "border-border-subtle"
          )}
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-sm font-medium text-text-secondary"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="What is this about?"
          className={cn(
            "w-full rounded-lg border bg-surface/50 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-emerald focus:outline-none focus:ring-1 focus:ring-emerald",
            errors.subject ? "border-red-500" : "border-border-subtle"
          )}
          {...register("subject")}
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-text-secondary"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Your message..."
          className={cn(
            "w-full resize-none rounded-lg border bg-surface/50 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-emerald focus:outline-none focus:ring-1 focus:ring-emerald",
            errors.message ? "border-red-500" : "border-border-subtle"
          )}
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald px-6 py-3.5 text-sm font-semibold text-background transition-all hover:bg-emerald-hover hover:shadow-lg hover:shadow-emerald/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
