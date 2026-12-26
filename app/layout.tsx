import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { site } from "@/lib/site";
const aspekta = localFont({ src: "../node_modules/@fontsource-variable/aspekta/files/aspekta-latin-wght-normal.woff2", weight: "100 900", display: "swap", variable: "--font", adjustFontFallback: "Arial" });
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: "Penstribe Publishing | Book Publishing Company in Nigeria", template: "%s | Penstribe Publishing" }, description: "Professional book publishing services in Nigeria: manuscript editing, book cover design, formatting, printing and marketing for authors, churches, universities and leaders." };
export const viewport: Viewport = { themeColor: "#162347", width: "device-width", initialScale: 1 };
const org = { "@context": "https://schema.org", "@type": "Organization", name: site.name, legalName: site.legalName, url: site.url, logo: `${site.url}/images/brand/penstribe-logo.png`, email: site.email, telephone: "+2349111687995", areaServed: "NG", contactPoint: { "@type": "ContactPoint", telephone: "+2349111687995", contactType: "customer service", areaServed: "NG", availableLanguage: "en" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={aspekta.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__ready)document.documentElement.classList.remove("js")},4000)` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <Nav /><main id="main">{children}</main><Footer /><Motion />
      </body>
    </html>
  );
}
