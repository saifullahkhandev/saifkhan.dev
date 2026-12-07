import { cn } from "@/lib/utils";
import React from "react";

function SubHeading({
  as: Tag = "h2",
  children,
  className,
}: {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "div";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag
      className={cn("fade-up text-secondary max-w-lg px-4 pt-4 text-sm md:text-base", className)}
      style={{ animationDelay: "0.1s" }}
    >
      {children}
    </Tag>
  );
}

export default SubHeading;
