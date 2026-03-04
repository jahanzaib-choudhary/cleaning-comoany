"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PhoneCall, Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const PHONE_NUMBER = "+1 (555) 123-4567";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled ? "backdrop-blur bg-white/80 shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="container-max flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-navy text-white font-semibold shadow-md">
            SC
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-navy">
              SparkClean Services
            </span>
            <span className="text-xs text-slate-500">
              Licensed & Insured Cleaning
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              pathname === "/" ? "text-navy" : "text-slate-600 hover:text-navy"
            }`}
          >
            Home
          </Link>
          <Link
            href="/services"
            className={`text-sm font-medium transition-colors ${
              pathname.startsWith("/services")
                ? "text-navy"
                : "text-slate-600 hover:text-navy"
            }`}
          >
            Services
          </Link>
          <a
            href="#testimonials"
            className="text-sm font-medium text-slate-600 hover:text-navy transition-colors"
          >
            Testimonials
          </a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${PHONE_NUMBER.replace(/[^+\d]/g, "")}`}>
            <Button variant="outline" size="sm" className="gap-2">
              <PhoneCall className="h-4 w-4" />
              <span>Call Now</span>
            </Button>
          </a>
          <Link href="#booking">
            <Button size="sm" className="shadow-md hover:shadow-lg">
              Book Online
            </Button>
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur">
          <div className="container-max flex flex-col gap-3 py-4">
            <Link
              href="/"
              className="text-sm font-medium text-slate-800"
            >
              Home
            </Link>
            <Link
              href="/services"
              className="text-sm font-medium text-slate-800"
            >
              Services
            </Link>
            <a
              href="#testimonials"
              className="text-sm font-medium text-slate-800"
            >
              Testimonials
            </a>
            <div className="mt-2 flex flex-col gap-2">
              <a href={`tel:${PHONE_NUMBER.replace(/[^+\d]/g, "")}`}>
                <Button className="w-full gap-2">
                  <PhoneCall className="h-4 w-4" />
                  Call Now
                </Button>
              </a>
              <Link href="#booking">
                <Button variant="outline" className="w-full">
                  Book Online
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

