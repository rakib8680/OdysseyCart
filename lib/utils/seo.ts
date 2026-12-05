import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/constants/images";

export interface SEOOptions {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  noIndex?: boolean;
}

const DEFAULT_TITLE = "OdysseyCart | Workspace, Audio & Everyday Goods";
const DEFAULT_DESCRIPTION =
  "Shop desks, audio gear, workspace tech, bags, and everyday goods with transparent shipping and Stripe checkout on OdysseyCart.";
const DEFAULT_IMAGE = DEFAULT_OG_IMAGE;

/**
 * Centralized SEO & Metadata construction utility.
 * Enforces DRY metadata structure, OpenGraph standards, Twitter card tags, and canonical links across all routes.
 */
export function constructMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  url = "/",
  noIndex = false,
}: SEOOptions = {}): Metadata {
  const formattedTitle = title
    ? title.includes("OdysseyCart")
      ? title
      : `${title} | OdysseyCart`
    : DEFAULT_TITLE;

  return {
    title: formattedTitle,
    description,
    openGraph: {
      title: formattedTitle,
      description,
      images: image ? [{ url: image }] : [{ url: DEFAULT_IMAGE }],
      url,
      siteName: "OdysseyCart",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: formattedTitle,
      description,
      images: image ? [image] : [DEFAULT_IMAGE],
    },
    alternates: {
      canonical: url,
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
