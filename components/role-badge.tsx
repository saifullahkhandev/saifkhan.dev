"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const roles = [
  "AI Engineer",
  "Software Engineer",
  "Web 3.0 Engineer",
  "Full Stack Engineer",
  "Design Engineer",
  "Flutter Developer",
  "React Native Developer",
  "Freelance Developer",
  "Open Source Contributor",
  "Tech Enthusiast",
];

export default function RoleBadge() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-secondary relative order-first mx-4 mb-2 flex w-fit justify-center overflow-hidden rounded-md px-2 py-0.5 text-sm shadow-[var(--shadow-aceternity)] sm:order-last sm:mx-0 sm:mb-0">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="inline-block whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
