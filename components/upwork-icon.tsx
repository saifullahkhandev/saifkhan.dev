import { cn } from "@/lib/utils";

/** Upwork logo from public/upwork.webp, sized like the Tabler icons it sits next to. */
export function UpworkIcon({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/upwork.webp" alt="" aria-hidden className={cn("object-contain", className)} />;
}
