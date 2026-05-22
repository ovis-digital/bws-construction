"use client";

import { useState } from "react";
import { services } from "@/data/services";

interface QuoteFormProps {
  className?: string;
  compact?: boolean;
  variant?: "default" | "hero";
}

export function QuoteForm({ className = "", compact = false, variant = "default" }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    service: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("sent");
      setFormData({ name: "", email: "", phone: "", address: "", service: "", message: "", website: "" });
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  const isHero = variant === "hero";
  const inputClass = isHero
    ? "w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder:text-gray-400"
    : "w-full px-4 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder:text-gray-400";
  const selectClass = isHero
    ? "w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-400 data-[selected]:text-gray-900"
    : "w-full px-4 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-400 data-[selected]:text-gray-900";

  if (status === "sent") {
    const sentContent = (
      <div className="text-center py-6">
        <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg className="w-7 h-7 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
          Thank You!
        </h3>
        <p className="text-gray-600">
          We&apos;ll get back to you as soon as we can.
        </p>
      </div>
    );
    if (isHero) return sentContent;
    return (
      <div className={`bg-white rounded-lg shadow-lg p-6 lg:p-8 ${className}`}>
        {sentContent}
      </div>
    );
  }

  const formFields = (
    <>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Full Name"
        required
        className={inputClass}
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email Address"
        required
        className={inputClass}
      />
      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        required
        className={inputClass}
      />
      <input
        type="text"
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Property Address"
        className={inputClass}
      />
      <select
        name="service"
        value={formData.service}
        onChange={handleChange}
        className={selectClass}
        data-selected={formData.service ? "" : undefined}
      >
        <option value="">Select a Service</option>
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.title}
          </option>
        ))}
      </select>
      {!compact && (
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          rows={isHero ? 2 : 3}
          className={`${inputClass} resize-none`}
        />
      )}
      {/* Honeypot — hidden from real users */}
      <div className="absolute opacity-0 -z-10" aria-hidden="true">
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {errorMsg && (
        <p className="text-red-600 text-xs">{errorMsg}</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className={`w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-semibold rounded-md transition-colors text-sm ${isHero ? "shadow-md" : ""}`}
      >
        {status === "sending" ? "Sending..." : "Get My Free Quote!"}
      </button>
    </>
  );

  if (isHero) {
    return (
      <form onSubmit={handleSubmit} className="relative space-y-3">
        {formFields}
      </form>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 lg:p-8 ${className}`}>
      <h3 className="font-heading font-bold text-xl text-gray-900 mb-1">
        Reach Out For A Free Quote!
      </h3>
      <p className="text-gray-500 text-sm mb-5">
        Fill out the form below and we&apos;ll get back to you promptly.
      </p>
      <form onSubmit={handleSubmit} className="relative space-y-4">
        {formFields}
      </form>
    </div>
  );
}
