import { Plus, CalendarClock, MessagesSquare, Mic, Users } from "lucide-react";
import { book } from "@/lib/books";
import { faqs } from "@/data/faqs";
import { site, startHref, wa } from "@/lib/site";
import { Book, Button, Label, SectionHeading } from "../ui";
import Calculator from "./Calculator";
import Marquee from "./Marquee";

export function Pricing() {
  return <section className="sec dots" id="pricing"><div className="wrap"><SectionHeading label="Pricing" title="Know what your book will cost before you begin.">Choose the services your manuscript requires, then receive a clear price for exactly that selection in Nigerian naira.</SectionHeading><Calculator /></div></section>;
}
export function Testimonials() {
  const b = book("deeper-roots");
  return (
    <section className="sec" id="stories"><div className="wrap">
      <SectionHeading label="Author stories" title="Hear from the authors we have worked with." />
      <div className="tst" data-reveal>
        <figure className="t-main"><div className="t-cov"><Book book={b} /></div><div><blockquote>“Penstribe Publishing transformed my manuscript into a professional book. The editing was thorough, the cover design exceeded my expectations, and the entire process was transparent from start to finish.”</blockquote><figcaption><b>Dr Winner Anigbogu</b><span>Author of Deeper Roots</span></figcaption></div></figure>
        <figure><blockquote>“Working with Penstribe was seamless. Their Automate platform made it easy to track my project, and the team delivered exactly what they promised. My book looks incredible!”</blockquote><figcaption><b>Published author</b><span>Lagos, Nigeria</span></figcaption></figure>
        <figure><blockquote>“The professionalism and attention to detail were outstanding. From editing to final formatting, every step was handled with care. I highly recommend Penstribe for any author serious about quality.”</blockquote><figcaption><b>Published author</b><span>Abuja, Nigeria</span></figcaption></figure>
      </div>
    </div></section>
  );
}
export function Bookivo() {
  const cards = ([["hero/hero-author-mobile", Mic, "Voice posts", "Share the journey between books"], ["services/writer-at-desk", CalendarClock, "Pre-orders", "Open orders before release day"], ["services/consultation", MessagesSquare, "Reading Rooms", "Discuss a book chapter by chapter"], ["backgrounds/closing-author-mobile", Users, "Subscriptions", "Readers follow and support you"]] as const).map(([src, I, t, d]) => <div className="bk" key={t}><img src={`/images/${src}.webp`} alt="" loading="lazy" width={600} height={720} /><p className="glass"><I size={22} strokeWidth={1.5} aria-hidden="true" /><span><b>{t}</b>{d}</span></p></div>);
  return (
    <section className="bookivo" id="bookivo">
      <div className="bk-l"><div data-reveal><Label>Bookivo</Label><h2 className="h-sub">Give your published book a home on Bookivo.</h2><p>Penstribe prepares your book. Bookivo, our sister platform, is where you publish it, meet your readers and earn from your work. Authors sell eBooks, paperbacks and hardcovers, and keep their rights.</p><Button href={site.bookivo.url} tone="navy">Explore Bookivo</Button></div></div>
      <div className="bk-r"><Marquee a={cards} /></div>
    </section>
  );
}
export function FaqList({ open = 0 }: { open?: number }) {
  return <div className="faqs">{faqs.map((f, i) => <details key={f.q} name="faq" open={i === open}><summary><Plus size={20} strokeWidth={1.75} aria-hidden="true" /><h3>{f.q}</h3></summary><p>{f.a}</p></details>)}</div>;
}
export function Faq() {
  return <section className="sec" id="faq"><div className="wrap faq-g"><header className="sh sh-left" data-reveal><Label>FAQs</Label><h2 className="h-sub">Questions about publishing your book?</h2><p className="lead">If yours is not here, send us a message and a member of the team will reply.</p><Button href={wa("Hello Penstribe, I have a question about publishing my book.")} tone="line">Ask on WhatsApp</Button></header><FaqList /></div></section>;
}
export function FinalCta() {
  return (
    <section className="final"><picture><source media="(max-width: 760px)" srcSet="/images/backgrounds/closing-author-mobile.webp" /><img src="/images/backgrounds/closing-author.webp" alt="An author sitting by a library window with his finished book on his lap" width={1920} height={1088} loading="lazy" /></picture>
      <div className="wrap" data-reveal><h2>Your next chapter starts here.</h2><p className="lead">Whether you have a completed manuscript or an idea you are ready to develop, our publishing team is here to help.</p><div className="btns"><Button href={startHref} tone="gold">Start Your Project</Button><Button href={wa("Hello Penstribe, I would like to talk to your team about publishing my book.")} tone="glass" arrow={false}>Talk to Our Team</Button></div></div>
    </section>
  );
}
