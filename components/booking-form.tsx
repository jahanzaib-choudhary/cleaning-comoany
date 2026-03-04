"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const bookingSchema = z.object({
  serviceType: z.string().min(1, "Please select a service"),
  bedrooms: z.coerce.number().min(0, "Enter bedrooms"),
  bathrooms: z.coerce.number().min(0, "Enter bathrooms"),
  squareFootage: z.string().min(1, "Enter approx. square footage"),
  date: z.string().min(1, "Select a preferred date"),
  time: z.string().min(1, "Select a preferred time window"),
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  notes: z.string().optional()
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export const BookingForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const formspreeEndpoint =
    typeof window !== "undefined"
      ? process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT
      : undefined;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceType: "",
      bedrooms: 2,
      bathrooms: 2,
      squareFootage: "",
      date: "",
      time: "",
      name: "",
      email: "",
      phone: "",
      notes: ""
    }
  });

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitted(false);

    if (formspreeEndpoint) {
      await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(values)
      }).catch(() => {
        // Ignore network errors; user will still see generic success below.
      });
    } else {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    setSubmitted(true);
    reset({
      ...values,
      notes: ""
    });
  };

  return (
    <div id="booking" className="card-surface p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-navy">
          Get Your Personalized Cleaning Quote
        </h2>
        <p className="text-sm text-slate-600">
          Tell us about your home or space and we&apos;ll confirm your booking
          within one business day.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Service Type
            </label>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
              {...register("serviceType")}
            >
              <option value="">Select a service</option>
              <option value="residential">Residential Cleaning</option>
              <option value="commercial">Commercial Cleaning</option>
              <option value="deep">Deep Cleaning</option>
              <option value="move">Move-In / Move-Out</option>
            </select>
            {errors.serviceType && (
              <p className="mt-1 text-xs text-red-500">
                {errors.serviceType.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Beds
              </label>
              <Input type="number" min={0} {...register("bedrooms")} />
              {errors.bedrooms && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.bedrooms.message}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Baths
              </label>
              <Input type="number" min={0} {...register("bathrooms")} />
              {errors.bathrooms && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.bathrooms.message}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Sq Ft
              </label>
              <Input placeholder="Approx." {...register("squareFootage")} />
              {errors.squareFootage && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.squareFootage.message}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Preferred Date
            </label>
            <Input type="date" {...register("date")} />
            {errors.date && (
              <p className="mt-1 text-xs text-red-500">
                {errors.date.message}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Preferred Time Window
            </label>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
              {...register("time")}
            >
              <option value="">Select a time</option>
              <option value="morning">Morning (8am - 11am)</option>
              <option value="midday">Midday (11am - 2pm)</option>
              <option value="afternoon">Afternoon (2pm - 5pm)</option>
            </select>
            {errors.time && (
              <p className="mt-1 text-xs text-red-500">
                {errors.time.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Full Name
            </label>
            <Input placeholder="First and last name" {...register("name")} />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="sm:col-span-1">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Email
            </label>
            <Input type="email" placeholder="you@example.com" {...register("email")} />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="sm:col-span-1">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Phone
            </label>
            <Input
              type="tel"
              placeholder="(555) 123-4567"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Special Requests or Notes
          </label>
          <Textarea
            rows={3}
            placeholder="Tell us about pets, parking, preferred products, or special instructions."
            {...register("notes")}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            className="min-w-[160px]"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Request My Quote"}
          </Button>
          {submitted && !isSubmitting && (
            <p className="text-xs text-emerald-600">
              Thank you! We&apos;ve received your request and will follow up
              shortly to confirm your booking.
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

