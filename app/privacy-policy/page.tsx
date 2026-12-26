import { PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";
export const metadata = meta("Privacy Policy", "How Penstribe Publishing handles the personal information you share through this website.", "/privacy-policy/");
export default function Page() {
  return <><PageHero label="Legal" title="Privacy Policy" /><section className="sec"><div className="wrap narrow prose legal">
    <p>This policy explains what happens to the information you share with {site.legalName} through this website.</p>
    <h2>What we collect</h2><p>This website does not create accounts, take payments or set advertising cookies. When you fill in the project or contact form, your answers are placed into a message that you send to us yourself, through WhatsApp or your own email app. The website does not keep a copy.</p><p>Once you send that message we hold the details in it, such as your name, contact information, and what you have told us about your book.</p>
    <h2>How we use it</h2><p>We use your details to answer your enquiry, prepare a price, carry out the services you choose and keep the records our business needs.</p>
    <h2>Your manuscript</h2><p>Manuscripts and personal information are treated as strictly confidential. Everyone working on your project is bound by a confidentiality agreement, and we do not share, sell or distribute your content without your written permission.</p>
    <h2>Other platforms</h2><p>WhatsApp, Penstribe Automate and Bookivo are separate services with their own privacy terms. Please read them before you use those services.</p>
    <h2>Your rights</h2><p>You can ask to see, correct or delete the personal information we hold about you, in line with Nigerian data protection law.</p>
    <h2>Contact</h2><p>Write to <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phoneDisplay}</a>.</p></div></section></>;
}
