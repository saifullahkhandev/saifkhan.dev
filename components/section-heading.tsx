import { cn } from "@/lib/utils";
import React from "react";

function SectionHeading({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  /** Seconds before the fade starts. Ignored when the visitor prefers reduced motion. */
  delay?: number;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "fade-up relative mt-4 w-fit max-w-lg text-sm font-normal text-neutral-800 md:text-base dark:text-neutral-300",
        className
      )}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      <Background />
      <span className="relative">{children}</span>
    </h2>
  );
}

export default SectionHeading;

const Background = () => {
  return (
    <span aria-hidden className="absolute inset-0 h-full w-full scale-[1.04] bg-neutral-100 dark:bg-neutral-800">
      <span className="absolute -top-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-300 motion-reduce:animate-none dark:bg-neutral-600" />
      <span className="absolute -top-px -right-px h-1 w-1 animate-pulse rounded-full bg-neutral-300 motion-reduce:animate-none dark:bg-neutral-600" />
      <span className="absolute -bottom-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-300 motion-reduce:animate-none dark:bg-neutral-600" />
      <span className="absolute -right-px -bottom-px h-1 w-1 animate-pulse rounded-full bg-neutral-300 motion-reduce:animate-none dark:bg-neutral-600" />
    </span>
  );
};
