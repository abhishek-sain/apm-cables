import type { Metadata } from "next";
import { company } from "@/data/company";

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${company.siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [`${company.siteUrl}/images/apm-cables-logo.jpeg`],
    },
    robots: { index: true, follow: true },
  };
}
