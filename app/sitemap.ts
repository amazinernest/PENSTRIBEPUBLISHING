import type { MetadataRoute } from "next";
import { books } from "@/lib/books"; import { services } from "@/data/services"; import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/about/", "/services/", ...services.map((s) => `/services/${s.slug}/`), "/process/", "/portfolio/", ...books.map((b) => `/portfolio/${b.slug}/`), "/pricing/", "/contact/", "/start/", "/faqs/", "/terms-and-conditions/", "/royalty-payment/", "/privacy-policy/"].map((u) => ({ url: site.url + u })); }
