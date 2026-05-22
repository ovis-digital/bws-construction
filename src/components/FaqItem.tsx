"use client";

import { useState } from "react";
import type { FaqItem as FaqItemType } from "@/data/faqs";

interface FaqItemProps {
  faq: FaqItemType;
}

export function FaqItem({ faq }: FaqItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <span className="font-medium text-sm text-gray-900 pr-4">
          {faq.question}
        </span>
        <svg
          className={`w-5 h-5 text-primary-600 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? "max-h-96" : "max-h-0"}`}
      >
        <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
          {faq.answer}
        </div>
      </div>
    </div>
  );
}
