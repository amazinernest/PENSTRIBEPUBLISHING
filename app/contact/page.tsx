import ProjectForm from "@/components/ProjectForm";
import { PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
import { site, startHref } from "@/lib/site";
import Link from "next/link";
export const metadata = meta("Contact Us", "Contact Penstribe Publishing by WhatsApp, phone or email to talk about publishing your book in Nigeria.", "/contact/");
export default function Page() { return <><PageHero label="Contact" title="Talk to a person about your book.">Send a message on WhatsApp, call us or write. We reply within 24 hours on business days.</PageHero><section className="sec"><div className="wrap formg"><ProjectForm brief={false} /><aside className="fa"><h2>Reach us directly</h2><dl><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener">{site.phoneDisplay}</a></dd><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd><dt>Royalties</dt><dd><a href={`mailto:${site.royaltiesEmail}`}>{site.royaltiesEmail}</a></dd></dl><p>Ready to begin? <Link href={startHref}>Start your project</Link> and tell us about your manuscript.</p></aside></div></section></>; }
