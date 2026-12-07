"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { socialLinks } from "@/constants/site";

// Email is shown in large text above these cards on the contact page, so it is left out here.
const profiles = socialLinks.filter((s) => s.name !== "Email");

export default function SocialProfiles() {
  return (
    <div className="mt-12  px-4">
      <h3 className="text-base font-medium text-neutral-800 dark:text-neutral-200">
        Find me across the web
      </h3>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
        Coding profiles, socials, and everywhere I share what I build.
      </p>

      {/* Two columns from sm up; an odd last card spans both so the grid never has a gap. */}
      <div
        className={cn(
          "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2",
          profiles.length % 2 === 1 && "sm:[&>*:last-child]:col-span-2"
        )}
      >
        {profiles.map((s, idx) => (
          <motion.a
            key={s.name}
            href={s.href}
            {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.06, ease: "easeInOut" }}
            className="group flex items-center gap-3 rounded-md border border-neutral-200 bg-white p-3 shadow-section-inset transition hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:bg-neutral-800"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-neutral-700 group-hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-300 dark:group-hover:text-neutral-100">
              <s.Icon className="size-5" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-medium text-neutral-800 dark:text-neutral-100">
                {s.name}
              </span>
              <span className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                {s.handle}
              </span>
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
