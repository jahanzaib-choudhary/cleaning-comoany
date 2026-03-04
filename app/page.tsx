import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Sparkles, Clock, Leaf, Users } from "lucide-react";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { Button } from "../components/ui/button";
import { AnimatedSection } from "../components/animated-section";
import { TestimonialsCarousel } from "../components/testimonials-carousel";
import { BookingForm } from "../components/booking-form";
import { MobileStickyBar } from "../components/mobile-sticky-bar";

export const metadata: Metadata = {
  title: "Professional Home & Office Cleaning",
  description:
    "American-owned, licensed and insured cleaning company providing residential, commercial, and deep cleaning services with 5-star quality.",
};

const trustBadges = [
  { label: "Licensed & Insured", icon: ShieldCheck },
  { label: "5-Star Rated Locally", icon: Sparkles },
  { label: "Background-Checked Teams", icon: Users }
];

const services = [
  {
    title: "Residential Cleaning",
    description:
      "Recurring weekly, bi-weekly, or monthly cleanings tailored to your home and lifestyle.",
    icon: HouseIcon
  },
  {
    title: "Commercial Cleaning",
    description:
      "Professional office, retail, and workspace cleaning that keeps your brand looking sharp.",
    icon: BuildingIcon
  },
  {
    title: "Deep Cleaning",
    description:
      "Wall-to-wall, top-to-bottom cleaning for spring refreshes, events, or special occasions.",
    icon: Sparkles
  },
  {
    title: "Move-In / Move-Out",
    description:
      "Detailed cleaning for empty homes and apartments to impress buyers, renters, and landlords.",
    icon: TruckIcon
  }
];

const whyUs = [
  {
    title: "American-Owned & Operated",
    description:
      "Locally run business with professional standards, clear communication, and a friendly team.",
    icon: FlagIcon
  },
  {
    title: "Consistent Quality",
    description:
      "Checklist-driven cleanings, supervised teams, and a 100% satisfaction guarantee on every visit.",
    icon: CheckCircle2
  },
  {
    title: "Safe & Responsible",
    description:
      "Fully insured, background-checked pros using family- and pet-friendly products.",
    icon: Leaf
  },
  {
    title: "Flexible Scheduling",
    description:
      "Early morning, daytime, and evening appointments designed around your calendar.",
    icon: Clock
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="pt-20 pb-20 md:pb-0">
        <section className="gradient-hero section-padding">
          <div className="container-max relative grid gap-10 lg:grid-cols-[1.3fr,1fr] lg:items-center">
            <div className="pointer-events-none absolute -left-24 -top-32 h-64 w-64 rounded-full bg-sky-300/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 top-40 h-56 w-56 rounded-full bg-fuchsia-300/35 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-20 bottom-0 h-40 rounded-[999px] bg-emerald-300/20 blur-3xl" />
            <AnimatedSection>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Sparkling spaces for bold, busy lives
                </div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  Cleaning that feels{" "}
                  <span className="bg-gradient-to-r from-sky-500 via-emerald-500 to-fuchsia-500 bg-clip-text text-transparent">
                    fresh, loud, and alive.
                  </span>
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  SparkClean Services delivers hotel-level cleaning for homes and offices
                  across the Greater Metro area. Licensed, insured, and 5-star rated with
                  flexible scheduling that works around your life.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href="#booking">
                    <Button size="lg" className="gap-2">
                      Book Cleaning Online
                    </Button>
                  </Link>
                  <a
                    href="tel:+15551234567"
                    className="inline-flex items-center gap-2 text-sm font-medium text-navy"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                      <PhoneIcon className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span>Call now for same-week availability</span>
                      <span className="text-xs text-slate-300/80">
                        (555) 123-4567
                      </span>
                    </span>
                  </a>
                </div>
                <div className="mt-4 grid gap-3 text-xs text-slate-600 sm:grid-cols-3 sm:text-sm">
                  {trustBadges.map((badge) => (
                    <div key={badge.label} className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200">
                        <badge.icon className="h-3.5 w-3.5 text-accent" />
                      </div>
                      <span>{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="space-y-4">
                <div className="relative h-32 overflow-hidden rounded-3xl bg-slate-200 shadow-soft sm:h-40">
                  <Image
                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
                    alt="Cleaner wiping down a bright kitchen counter"
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="card-surface relative overflow-hidden p-6 shadow-soft">
                  <div className="absolute inset-x-0 -top-20 h-40 bg-gradient-to-b from-sky-500/30 via-fuchsia-500/20 to-transparent pointer-events-none" />
                  <div className="relative space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                      Next Available Appointments
                    </p>
                    <div className="grid gap-2 text-sm text-slate-100">
                      <AvailabilityRow day="Tomorrow" slots="9:00am, 11:30am" />
                      <AvailabilityRow day="Friday" slots="10:00am, 2:30pm, 4:00pm" />
                      <AvailabilityRow day="Saturday" slots="8:30am, 1:00pm" />
                    </div>
                    <p className="text-xs text-slate-300/80">
                      Flexible scheduling for homes, apartments, offices, and short-term rentals.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <AnimatedSection>
          <section className="section-padding">
            <div className="container-max space-y-8">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-semibold text-navy">
                    Services for every space
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    From studio apartments to growing offices, we bring the same white-glove care.
                  </p>
                </div>
                <Link href="/services">
                  <Button variant="outline" size="sm">
                    View all services
                  </Button>
                </Link>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {services.map((service) => (
                  <div
                    key={service.title}
                    className="card-surface group flex flex-col gap-3 p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-navy">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {service.description}
                    </p>
                    <span className="mt-auto text-xs font-semibold text-accent">
                      Get a tailored quote →
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className="section-padding">
            <div className="container-max grid gap-10 lg:grid-cols-[1.2fr,1fr] lg:items-center">
              <div className="relative h-[260px] overflow-hidden rounded-3xl bg-slate-200 shadow-soft sm:h-[320px]">
                <Image
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80"
                  alt="SparkClean team cleaning a bright modern kitchen"
                  fill
                  priority={false}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-sm text-slate-50">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-emerald-200">
                      Real homes, real results
                    </p>
                    <p className="text-sm font-semibold">
                      Weekly clean for a busy family of five in the Heights.
                    </p>
                  </div>
                  <div className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-emerald-700 shadow-sm">
                    90 min · 2 pros
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-navy">
                  See the SparkClean difference.
                </h2>
                <p className="text-sm text-slate-600">
                  Whether it&apos;s sticky fingerprints on the fridge, pet hair on the sofa,
                  or office dust that never seems to end—we love transforming lived-in spaces
                  into fresh, photo-ready rooms.
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="relative h-20 overflow-hidden rounded-2xl bg-slate-200">
                    <Image
                      src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80"
                      alt="Tidy living room after cleaning"
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-20 overflow-hidden rounded-2xl bg-slate-200">
                    <Image
                      src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80"
                      alt="Bright bathroom with sparkling fixtures"
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-20 overflow-hidden rounded-2xl bg-slate-200">
                    <Image
                      src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80"
                      alt="Clean office workspace with organized desk"
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  Photos are representative examples. Your cleaning plan is tailored to your home,
                  office, and preferences.
                </p>
              </div>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className="section-padding bg-slate-100/70">
            <div className="container-max grid gap-10 lg:grid-cols-[1.2fr,1fr] lg:items-center">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-navy">
                  Why families and businesses choose SparkClean.
                </h2>
                <p className="text-sm text-slate-600">
                  We know inviting someone into your home or office is a big deal.
                  Our cleaners are carefully vetted, thoroughly trained, and held to the
                  highest standards on every visit.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {whyUs.map((item) => (
                    <div
                      key={item.title}
                      className="card-surface flex flex-col gap-2 p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-navy text-white">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-sm font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="testimonials">
                <TestimonialsCarousel />
              </div>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className="section-padding">
            <div className="container-max grid gap-10 lg:grid-cols-[1.1fr,1fr] lg:items-start">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-navy">
                  Simple, reliable booking with no surprises.
                </h2>
                <p className="text-sm text-slate-600">
                  Share a few details about your space and ideal schedule.
                  We&apos;ll follow up with a clear quote and options that fit your needs.
                </p>
                <div className="relative h-32 overflow-hidden rounded-3xl bg-slate-200 shadow-sm sm:h-40">
                  <Image
                    src="https://images.unsplash.com/photo-1581579188871-45ea61f2a0c8?auto=format&fit=crop&w=900&q=80"
                    alt="Smiling cleaner putting finishing touches on a kitchen"
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="object-cover"
                  />
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Flat, upfront pricing—no hidden fees.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Same cleaner or team whenever possible.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Easy rescheduling with 24 hours&apos; notice.
                  </li>
                </ul>
              </div>

              <BookingForm />
            </div>
          </section>
        </AnimatedSection>
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

function AvailabilityRow(props: { day: string; slots: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 text-xs shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
          <ClockIcon className="h-3.5 w-3.5" />
        </span>
        <span className="font-semibold text-slate-800">{props.day}</span>
      </div>
      <span className="text-[11px] font-medium text-slate-500">
        {props.slots}
      </span>
    </div>
  );
}

function PhoneIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M6.6 2.9c-.4-.2-.9-.1-1.2.2L3.8 4.7c-.8.8-1 2-.5 3 2.2 4.3 5.7 7.8 10 10 1 .5 2.2.3 3-.5l1.6-1.6c.3-.3.4-.8.2-1.2l-1.3-2.6c-.3-.6-1-.8-1.6-.5l-1.5.8c-.3.2-.7.2-1-.1l-2.1-2.1c-.3-.3-.3-.7-.1-1l.8-1.5c.3-.6.1-1.3-.5-1.6L6.6 2.9z"
      />
    </svg>
  );
}

function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 2c.6 0 1 .4 1 1v3.2l2.1 2.1a1 1 0 0 1-1.4 1.4l-2.4-2.4A1 1 0 0 1 11 11V7c0-.6.4-1 1-1z"
      />
    </svg>
  );
}

function HouseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M11.3 2.3a1 1 0 0 1 1.4 0l8 8a1 1 0 0 1-1.4 1.4L19 10.4V19a2 2 0 0 1-2 2h-3v-5H10v5H7a2 2 0 0 1-2-2v-8.6l-.3.3A1 1 0 0 1 3.3 10l8-8z"
      />
    </svg>
  );
}

function BuildingIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M5 3a2 2 0 0 0-2 2v15h6v-4h6v4h6V7a2 2 0 0 0-2-2h-4V5a2 2 0 0 0-2-2H5zm0 2h7v13H5V5zm9 2h4v11h-4V7zM7 7h3v2H7V7zm0 4h3v2H7v-2zm0 4h3v2H7v-2zm9-4h2v2h-2v-2zm0-4h2v2h-2V7z"
      />
    </svg>
  );
}

function TruckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M4 5a2 2 0 0 0-2 2v8h2.2a3 3 0 0 1 5.6 0h4.4a3 3 0 0 1 5.6 0H22v-5.2a2 2 0 0 0-.4-1.2l-2.1-2.8A2 2 0 0 0 18 7h-2V5H4zm0 2h10v6H4V7zm14.3 2.2.9 1.2H16V9h2a.5.5 0 0 1 .3.2zM8 17a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0zm9 0a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0z"
      />
    </svg>
  );
}

function FlagIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M5 3a1 1 0 0 0-1 1v17a1 1 0 1 0 2 0v-5h4.5l1.2 1.5a1 1 0 0 0 1.6 0L15.5 16H20a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H5zm1 2h13v8h-3.5a1 1 0 0 0-.8.4L13 15.5l-1.7-2.1a1 1 0 0 0-.8-.4H6V5z"
      />
    </svg>
  );
}

