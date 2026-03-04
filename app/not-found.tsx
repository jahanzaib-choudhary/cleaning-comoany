import Link from "next/link";
import { Button } from "../components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="section-padding container-max flex flex-col items-center justify-center text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">
          404 · Page not found
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          Looks like this space hasn&apos;t been cleaned yet.
        </h1>
        <p className="mt-3 max-w-md text-sm text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s
          get you back to sparkling spaces.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/">
            <Button size="lg">Back to homepage</Button>
          </Link>
          <Link href="/services">
            <Button variant="outline" size="lg">
              View our services
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

