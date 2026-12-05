"use client";

const UPWORK_PROFILE_URL = "https://www.upwork.com/freelancers/~011fa2be0157307988?mp_source=share";
const BRAND_BG = "#1D4354";
const BRAND_GREEN = "#14A800";

function UpworkLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703 0 1.489-1.211 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function UpworkBadge() {
  return (
    <div className="group relative inline-flex">
      <a
        href={UPWORK_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View Upwork profile"
        className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-white shadow-md ring-1 ring-white/10 transition hover:brightness-110"
        style={{ backgroundColor: BRAND_BG }}
      >
        <span
          className="flex h-4 w-4 items-center justify-center rounded-full text-white"
          style={{ backgroundColor: BRAND_GREEN }}
        >
          <UpworkLogo className="h-2.5 w-2.5" />
        </span>
        <span className="whitespace-nowrap">Top Rated Plus</span>
        <span className="relative ml-0.5 flex h-2 w-2">
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
            style={{ backgroundColor: BRAND_GREEN }}
          />
          <span
            className="relative inline-flex h-2 w-2 rounded-full ring-2 ring-white/30"
            style={{ backgroundColor: BRAND_GREEN }}
          />
        </span>
      </a>

      <div
        role="tooltip"
        className="pointer-events-none absolute top-full left-1/2 z-50 mt-3 w-72 origin-top -translate-x-1/2 scale-95 opacity-0 transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:scale-100 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:scale-100 group-focus-within:opacity-100"
      >
        <div className="mx-auto -mb-1.5 h-3 w-3 rotate-45 border-l border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900" />
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
          <div
            className="flex items-center gap-3 p-4 text-white"
            style={{ backgroundColor: BRAND_BG }}
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: BRAND_GREEN }}
            >
              <UpworkLogo className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">
                Saifullah Khan
              </div>
              <div className="truncate text-xs text-white/70">
                Full-Stack, Devops & AI Engineer
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center gap-2 rounded-md bg-neutral-50 px-2.5 py-1.5 text-xs dark:bg-neutral-800">
              <span
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: BRAND_GREEN }}
              >
                <CheckIcon className="h-3 w-3" />
              </span>
              <span className="font-medium text-neutral-700 dark:text-neutral-200">
                Top Rated Plus
              </span>
              <span className="text-neutral-500 dark:text-neutral-400">
                — Top 3% of talent on Upwork
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md border border-neutral-200 px-2 py-2 dark:border-neutral-800">
                <div
                  className="text-sm font-bold"
                  style={{ color: BRAND_GREEN }}
                >
                  100%
                </div>
                <div className="text-[10px] uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                  Job Score
                </div>
              </div>
              <div className="rounded-md border border-neutral-200 px-2 py-2 dark:border-neutral-800">
                <div
                  className="text-sm font-bold"
                  style={{ color: BRAND_GREEN }}
                >
                  5.0 ★
                </div>
                <div className="text-[10px] uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                  Rating
                </div>
              </div>
              <div className="rounded-md border border-neutral-200 px-2 py-2 dark:border-neutral-800">
                <div
                  className="text-sm font-bold"
                  style={{ color: BRAND_GREEN }}
                >
                  20+
                </div>
                <div className="text-[10px] uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                  Jobs Done
                </div>
              </div>
            </div>

            <a
              href={UPWORK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
              style={{ backgroundColor: BRAND_GREEN }}
            >
              View Upwork Profile
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className="h-3 w-3"
              >
                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
