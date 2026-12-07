import type { Metadata } from "next";
import { SITE_NAME } from "@/constants/site";

type PageImage = { url: string; width?: number; height?: number; alt?: string };

/** Per-page title, description, canonical URL and matching Open Graph tags. */
export function pageMetadata({
  title,
  description,
  path,
  images,
}: {
  title: string;
  description: string;
  path: string;
  images?: PageImage[];
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      ...(images ? { images } : {}),
    },
  };
}
