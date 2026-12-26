import { loginHref, site, startHref } from "@/lib/site";
import { A } from "./ui";
const cols = [
  { t: "Company", l: [["About Us", "/about/"], ["Our Process", "/process/"], ["Portfolio", "/portfolio/"], ["Pricing", "/pricing/"], ["Contact", "/contact/"]] },
  { t: "Services", l: [["Editorial Services", "/services/editorial/"], ["Book Design", "/services/design-and-production/"], ["Book Printing", "/services/design-and-production/#book-printing"], ["Marketing and Promotion", "/services/marketing/"], ["Publishing Consultation", "/services/consultation/"]] },
  { t: "Author Resources", l: [["Penstribe Automate", "/#automate"], ["Author Login", loginHref], ["Start a Project", startHref], ["Bookivo", site.bookivo.url], ["Frequently Asked Questions", "/faqs/"], ["Royalty Policy", "/royalty-payment/"]] },
];
export default function Footer() {
  const social = Object.entries(site.social).filter(([, u]) => u);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-top">
          <div className="f-brand">
            <A href="/" className="logo"><img src="/images/brand/penstribe-logo.webp" alt="Penstribe Publishing House" width={720} height={360} loading="lazy" /></A>
            <p>Professional book publishing services for authors in Nigeria and beyond, from the first draft to the finished book.</p>
            {social.length > 0 && <p className="f-social">{social.map(([n, u]) => <A key={n} href={u}>{n === "x" ? "X" : n[0].toUpperCase() + n.slice(1)}</A>)}</p>}
          </div>
          <div className="f-cols">
            {cols.map((c) => <div key={c.t}><h2>{c.t}</h2><ul>{c.l.map(([n, h]) => <li key={n}><A href={h}>{n}</A></li>)}</ul></div>)}
            <div><h2>Contact</h2><ul><li><A href={`mailto:${site.email}`}>{site.email}</A></li><li><A href={site.phoneHref}>{site.phoneDisplay}</A></li><li><A href={site.whatsapp}>WhatsApp</A></li></ul></div>
          </div>
        </div>
        <div className="f-end">
          <p>© <span data-year>{new Date().getFullYear()}</span> {site.name}. All rights reserved. {site.rc}</p>
          <p><A href="/privacy-policy/">Privacy Policy</A><A href="/terms-and-conditions/">Terms and Conditions</A></p>
          <p>Designed and developed by <A href="https://www.e65web.com.ng/">E65Web</A></p>
        </div>
      </div>
    </footer>
  );
}
