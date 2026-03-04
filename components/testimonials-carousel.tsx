"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Emily Johnson",
    role: "Homeowner",
    quote:
      "SparkClean has been a lifesaver for our busy family. The team is always on time, professional, and our home has never looked better."
  },
  {
    name: "Michael Smith",
    role: "Office Manager",
    quote:
      "We rely on SparkClean for our weekly office cleaning. They are thorough, trustworthy, and keep our workspace looking sharp for clients."
  },
  {
    name: "Sarah Williams",
    role: "Property Manager",
    quote:
      "Their move-out deep cleans are exceptional. It makes turnovers smooth and helps us list units faster and at top dollar."
  }
];

export const TestimonialsCarousel: React.FC = () => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  const current = TESTIMONIALS[index];

  const goNext = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const goPrev = () =>
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="relative card-surface overflow-hidden p-8 sm:p-10">
      <div className="mb-4 flex items-center gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent text-accent" />
        ))}
        <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          5-Star Rated by Local Families & Businesses
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.name}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-lg text-slate-900 sm:text-xl">
            “{current.quote}”
          </p>
          <div className="mt-6 flex flex-col gap-1 text-sm">
            <span className="font-semibold text-navy">{current.name}</span>
            <span className="text-slate-500">{current.role}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex gap-1">
          {TESTIMONIALS.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-5 rounded-full ${
                i === index ? "bg-navy" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

