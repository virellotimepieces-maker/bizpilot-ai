import type { Metadata } from "next";
import { BIZLYRO_PUBLIC_ORIGIN } from "@/lib/public-origin";

export function utilityMetadata(input: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const url = `${BIZLYRO_PUBLIC_ORIGIN}${input.path}`;
  const index = input.index !== false;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: "Bizlyro AI",
      title: input.title,
      description: input.description,
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
    },
    robots: {
      index,
      follow: index,
    },
  };
}
