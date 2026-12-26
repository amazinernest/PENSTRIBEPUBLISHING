import type { Metadata } from "next";
export const meta = (title: string, description: string, path: string, image = "/images/og.jpg"): Metadata => ({
  title, description, alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", siteName: "Penstribe Publishing", locale: "en_NG", images: [{ url: image, ...(image === "/images/og.jpg" ? { width: 1200, height: 630 } : {}) }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
});
