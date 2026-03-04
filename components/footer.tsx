import { PhoneCall, MapPin, Mail } from "lucide-react";

const PHONE_NUMBER = "+1 (555) 123-4567";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="section-padding container-max grid gap-10 md:grid-cols-[1.4fr,1fr]">
        <div className="space-y-5">
          <h3 className="text-lg font-semibold text-navy">
            SparkClean Services
          </h3>
          <p className="max-w-xl text-sm text-slate-600">
            Professional, reliable cleaning for busy families and growing
            businesses. Serving the Greater Metro area with licensed, insured,
            and background-checked cleaners.
          </p>

          <div className="space-y-2 text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <PhoneCall className="h-4 w-4 text-accent" />
              <a
                href={`tel:${PHONE_NUMBER.replace(/[^+\d]/g, "")}`}
                className="hover:text-accent"
              >
                {PHONE_NUMBER}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent" />
              <a
                href="mailto:hello@sparkcleanservices.com"
                className="hover:text-accent"
              >
                hello@sparkcleanservices.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" />
              <span>123 Main Street, Suite 200, Anytown, USA</span>
            </div>
          </div>
        </div>

        <div className="card-surface h-64 overflow-hidden p-0">
          <iframe
            title="Service Area Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d-122.419415!3d37.774929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjgiTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1700000000000"
            width="100%"
            height="100%"
            loading="lazy"
            className="border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="border-t border-slate-200 bg-slate-50">
        <div className="container-max flex flex-col items-center justify-between gap-3 py-4 text-xs text-slate-500 md:flex-row">
          <span>© {new Date().getFullYear()} SparkClean Services. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="/services" className="hover:text-accent">
              Services
            </a>
            <a href="#booking" className="hover:text-accent">
              Book Online
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

