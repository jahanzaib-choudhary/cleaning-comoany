"use client";

import { motion } from "framer-motion";

export default function GlobalLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-3">
        <motion.div
          className="h-10 w-10 rounded-3xl bg-gradient-to-tr from-sky-500 via-emerald-500 to-fuchsia-500"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
          Loading SparkClean
        </p>
      </div>
    </main>
  );
}

