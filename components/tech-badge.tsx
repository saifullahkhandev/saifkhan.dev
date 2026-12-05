"use client";
import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import { techIcons } from "@/constants/tech-icons";

export function TechBadge({ tech }: { tech: string }) {
  const item = techIcons[tech];
  const [hovered, setHovered] = useState(false);
  const [textWidth, setTextWidth] = useState(0);
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (measureRef.current) {
      setTextWidth(measureRef.current.scrollWidth);
    }
  }, []);

  if (!item) return null;

  return (
    <div
      className="relative flex items-center justify-start rounded-full border border-neutral-200 bg-neutral-100 p-1 text-xs text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 -mr-3 hover:z-10"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* hidden clone to measure exact text width */}
      <span
        ref={measureRef}
        aria-hidden
        className="pointer-events-none absolute opacity-0 whitespace-nowrap text-xs"
      >
        {item.name}
      </span>

      <motion.span
        animate={{ paddingRight: hovered ? 5 : 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="shrink-0 flex items-center dark:text-neutral-200"
      >
        {item.icon}
      </motion.span>

      <motion.span
        animate={{
          width: hovered ? textWidth : 0,
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="overflow-hidden whitespace-nowrap text-neutral-500 dark:text-neutral-200"
      >
        {item.name}
      </motion.span>
    </div>
  );
}
