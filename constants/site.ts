import type { ComponentType } from "react";
import {
  IconBrandHackerrank,
  IconBrandInstagram,
  IconBrandLeetcode,
  IconMail,
} from "@tabler/icons-react";
import { UpworkIcon } from "@/components/upwork-icon";

export const SITE_URL = "https://saifkhan-dev.vercel.app";
export const SITE_NAME = "Saifullah Khan";
export const SITE_TITLE = "Saifullah Khan | AI & Full-Stack Engineer";
export const SITE_DESCRIPTION =
  "Senior full-stack engineer building SaaS products end to end with Next.js, TypeScript, Supabase and the Claude API. Open to full-time remote roles.";

// While this is null, every email button and mailto link stays hidden.
export const EMAIL: string | null = "saifullahkhan.dev@gmail.com";

// TODO: set to "/resume.pdf" once public/resume.pdf exists. While this is null,
// the "Resume" links in the hero and on the About page stay hidden.
export const RESUME_URL: string | null = null;

export const UPWORK_URL = "https://www.upwork.com/freelancers/~011fa2be0157307988?mp_source=share";
export const INSTAGRAM_URL = "https://www.instagram.com/saifkhandotdev/";
export const LEETCODE_URL = "https://leetcode.com/u/saifullahkhan72437/";
export const HACKERRANK_URL = "https://www.hackerrank.com/profile/saifullahkhan721";
// Hidden for now. To show X, uncomment this line and add an entry to `socialLinks` below.
// export const X_URL = "https://x.com/saifkhandotdev";

export type SocialLink = {
  name: string;
  handle: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  external: boolean;
};

// Order matters: footer and contact page both render this list as is.
export const socialLinks: SocialLink[] = [
  ...(EMAIL
    ? [{ name: "Email", handle: EMAIL, href: `mailto:${EMAIL}`, Icon: IconMail, external: false }]
    : []),
  { name: "Upwork", handle: "Top Rated Plus", href: UPWORK_URL, Icon: UpworkIcon, external: true },
  { name: "Instagram", handle: "@saifkhandotdev", href: INSTAGRAM_URL, Icon: IconBrandInstagram, external: true },
  { name: "LeetCode", handle: "saifullahkhan72437", href: LEETCODE_URL, Icon: IconBrandLeetcode, external: true },
  { name: "HackerRank", handle: "saifullahkhan721", href: HACKERRANK_URL, Icon: IconBrandHackerrank, external: true },
];
