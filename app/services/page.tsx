import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Sparkles, ShieldCheck, Clock } from "lucide-react";
import { Navbar } from "../../components/navbar";
import { Footer } from "../../components/footer";
import { AnimatedSection } from "../../components/animated-section";
import { Button } from "../../components/ui/button";
import { Accordion, type AccordionItem } from "../../components/ui/accordion";

export const metadata: Metadata = {
  title: "Cleaning Services & Pricing",
  description:
    "Explore SparkClean's residential, commercial, deep cleaning, and move-in/move-out services. Get a tailored quote for your home or business.",
};

const serviceCards = [
  {
    title: "Residential Cleaning",
    badge: "Most Popular",
    description:
      "Hotel-level cleaning for houses, condos, and apartments with flexible recurring schedules.",
    startingAt: "$129",
    highlights: ["Weekly, bi-weekly, or monthly", "Kitchen, baths, floors, and dusting", "Add-ons for inside fridge, oven, and more"]
  },
  {
    title: "Commercial Cleaning",
    badge: "For Offices & Retail",
    description:
      "Professional cleaning for offices, retail spaces, and common areas to support your brand.",
    startingAt: "Custom",
    highlights: ["After-hours scheduling", "Restrooms, break rooms, and lobbies", "Multi-location support available"]
  },
  {
    title: "Deep Cleaning",
    badge: "Detail-Oriented",
    description:
      "Top-to-bottom clean ideal for spring refreshes, events, or before/after hosting guests.",
    startingAt: "$219",
    highlights: ["Baseboards, trim, and doors", "Detailed kitchen and baths", "High-touch surfaces disinfected"]
  },
  {
    title: "Move-In / Move-Out",
    badge: "For Empty Homes",
    description:
      "Detailed cleaning for empty homes and apartments for landlords, renters, and sellers.",
    startingAt: "$249",
    highlights: ["Inside cabinets and drawers", "Inside fridge and oven options", "Ideal for listings and inspections"]
  }
];

const faqs: AccordionItem[] = [
  {
    id: "supplies",
    question: "Do you bring your own cleaning supplies and equipment?",
    answer:
      "Yes. Our teams arrive fully equipped with professional-grade, family- and pet-friendly products, microfiber cloths, mops, and vacuums. If you prefer we use your preferred products, just let us know."
  },
  {
    id: "pricing",
    question: "How does pricing work for my home or office?",
    answer:
      "We provide upfront, tailored quotes based on the size of your space, level of detail needed, and frequency of service. After you share details through our booking form, we confirm pricing before you are ever charged."
  },
  {
    id: "satisfaction",
    question: "What if I am not satisfied after a cleaning?",
    answer:
      "Your satisfaction is guaranteed. If something was missed, contact us within 24 hours and we will return to make it right at no additional cost."
  },
  {
    id: "access",
    question: "How do you handle home or office access?",
    answer:
      "We work with key codes, lockboxes, front desk access, and more. All access details are stored securely and only shared with your assigned team."
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="pt-24 pb-20">
        <AnimatedSection>
          <section className="section-padding pb-10">
            <div className="container-max space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Funky-fresh Cleaning Services
              </div>
              <div className="grid gap-6 lg:grid-cols-[1.4fr,1fr] lg:items-end">
                <div className="space-y-3">
                  <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                    Cleaning packages built for real life.
                  </h1>
                  <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Every home and business is different. Our core packages make it simple
                    to get the right level of clean—with add-ons, deep cleaning, and move
                    services available when you need them.
                  </p>
                </div>
                <div className="space-y-2 rounded-2xl bg-white px-4 py-3 text-xs shadow-sm ring-1 ring-fuchsia-300/60">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-fuchsia-500" />
                    <span className="font-semibold text-navy">
                      100% satisfaction guaranteed
                    </span>
                  </div>
                  <p className="text-slate-600">
                    If we ever miss a spot, we&apos;ll return to re-clean the affected areas—free of charge.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className="section-padding pt-0">
            <div className="container-max grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {serviceCards.map((card) => (
                <article
                  key={card.title}
                  className="card-surface flex flex-col gap-4 p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-fuchsia-400/70"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm font-semibold text-navy">
                      {card.title}
                    </h2>
                    <span className="rounded-full bg-fuchsia-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-fuchsia-700">
                      {card.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{card.description}</p>
                  <div className="mt-1 flex items-baseline gap-1 text-sm">
                    <span className="text-xs uppercase tracking-wide text-slate-500">
                      Starting at
                    </span>
                    <span className="font-semibold text-emerald-600">
                      {card.startingAt}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    {card.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-3">
                    <Button variant="outline" size="sm" className="w-full">
                      Get a custom quote
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className="section-padding bg-gradient-to-r from-sky-50 via-emerald-50 to-fuchsia-50">
            <div className="container-max grid gap-10 lg:grid-cols-[1.15fr,1fr] lg:items-center">
              <div className="space-y-5">
                <h2 className="text-2xl font-semibold text-navy">
                  What&apos;s included in a standard home cleaning?
                </h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <IncludedColumn
                    title="Kitchen & common areas"
                    items={[
                      "Countertops, sinks, and stovetops wiped",
                      "Exterior of appliances cleaned",
                      "Floors vacuumed and mopped",
                      "Trash removed and liners replaced"
                    ]}
                  />
                  <IncludedColumn
                    title="Bedrooms & bathrooms"
                    items={[
                      "Surfaces dusted and wiped",
                      "Mirrors and fixtures shined",
                      "Toilets, tubs, and showers cleaned",
                      "Beds made and linens tidied"
                    ]}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Need something more detailed? Deep clean and move clean checklists are available upon request.
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative h-56 overflow-hidden rounded-3xl bg-slate-200 shadow-soft sm:h-64">
                  <Image
                    src="https://images.unsplash.com/photo-1581579188871-45ea61f2a0c8?auto=format&fit=crop&w=1000&q=80"
                    alt="Bright kitchen after professional cleaning"
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-sm">
                    Standard home clean · 2 bed / 2 bath
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent" />
                    <h3 className="text-sm font-semibold text-navy">
                      How often should I schedule cleanings?
                    </h3>
                  </div>
                  <ul className="mt-2 space-y-2 text-xs text-slate-600">
                    <li>
                      <span className="font-semibold text-slate-800">
                        Weekly:
                      </span>{" "}
                      Best for busy households, parents, and pet owners.
                    </li>
                    <li>
                      <span className="font-semibold text-slate-800">
                        Bi-weekly:
                      </span>{" "}
                      Our most popular option—keeps things fresh without overdoing it.
                    </li>
                    <li>
                      <span className="font-semibold text-slate-800">
                        Monthly:
                      </span>{" "}
                      Great for light-traffic homes and seasonal refreshes.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className="section-padding">
            <div className="container-max grid gap-8 lg:grid-cols-[1.1fr,1fr] lg:items-start">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-navy">
                  Frequently asked questions
                </h2>
                <p className="text-sm text-slate-600">
                  Have more questions? These are some of the most common ones we hear
                  from homeowners, office managers, and property professionals.
                </p>
                <Accordion items={faqs} />
              </div>

              <div className="card-surface space-y-4 p-5 text-sm">
                <h3 className="text-base font-semibold text-navy">
                  Ready for a quote?
                </h3>
                <p className="text-slate-600">
                  Share a few details about your space and ideal schedule and we&apos;ll provide
                  clear, upfront pricing—usually within one business day.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li>• No long-term contracts required</li>
                  <li>• Flexible scheduling options</li>
                  <li>• Licensed, insured, and background-checked teams</li>
                </ul>
                <div className="pt-2">
                  <Button className="w-full">Start my quote</Button>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}

function IncludedColumn(props: { title: string; items: string[] }) {
  return (
    <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-sm font-semibold text-navy">{props.title}</h3>
      <ul className="space-y-1.5 text-xs text-slate-600">
        {props.items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

