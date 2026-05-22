"use client";

import { useMemo } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";

interface ServicesGridProps {
  limit?: number;
  showViewAll?: boolean;
  title?: string;
  subtitle?: string;
}

export function ServicesGrid({
  limit,
  showViewAll = true,
  title = "Our Services",
  subtitle = "From roofing to full home remodels, we deliver quality craftsmanship on every project.",
}: ServicesGridProps) {
  const shuffled = useMemo(() => {
    const arr = [...services];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);

  const displayServices = limit ? shuffled.slice(0, limit) : shuffled;

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-2">
              {title}
            </h2>
            <p className="text-gray-600 text-base md:text-lg max-w-2xl">
              {subtitle}
            </p>
          </div>
          {showViewAll && limit && (
            <Link
              href="/services"
              className="text-primary-600 hover:text-primary-700 font-semibold text-sm shrink-0"
            >
              View All Services →
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        {showViewAll && limit && (
          <div className="mt-10 text-center md:hidden">
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors"
            >
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
