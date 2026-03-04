"use client";

import Link from "next/link";
import { PhoneCall, CalendarCheck2 } from "lucide-react";
import { Button } from "./ui/button";

const PHONE_NUMBER = "+1 (555) 123-4567";

export const MobileStickyBar: React.FC = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-2 shadow-[0_-4px_12px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-md gap-2">
        <a
          href={`tel:${PHONE_NUMBER.replace(/[^+\d]/g, "")}`}
          className="flex-1"
        >
          <Button
            size="sm"
            className="flex w-full items-center justify-center gap-1.5"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Call Now</span>
          </Button>
        </a>
        <Link href="#booking" className="flex-1">
          <Button
            size="sm"
            variant="outline"
            className="flex w-full items-center justify-center gap-1.5"
          >
            <CalendarCheck2 className="h-4 w-4" />
            <span>Book Online</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};

