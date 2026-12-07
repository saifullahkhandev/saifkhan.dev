import { cn } from "@/lib/utils";
import { EMAIL } from "@/constants/site";
import { ButtonLink } from "./button-link";

export default function ContactBlock({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "rounded-xl border border-neutral-200 bg-neutral-100 px-6 py-10 text-center dark:border-neutral-700 dark:bg-neutral-800",
        className
      )}
    >
      <h2 className="text-primary text-2xl font-bold tracking-tighter md:text-3xl">
        Need an engineer who can own the whole product?
      </h2>
      <div className="mt-6 flex justify-center">
        {/* Falls back to the contact page until EMAIL is set in constants/site.ts. */}
        {EMAIL ? (
          <ButtonLink href={`mailto:${EMAIL}`}>Email me</ButtonLink>
        ) : (
          <ButtonLink href="/contact">Contact me</ButtonLink>
        )}
      </div>
    </section>
  );
}
