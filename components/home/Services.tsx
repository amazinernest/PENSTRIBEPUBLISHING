import { Bold, Italic, MessageSquareText, Heart, Send, MessageCircle, Play } from "lucide-react";
import { book } from "@/lib/books";
import { wa } from "@/lib/site";
import { services } from "@/data/services";
import { Book, Button, Label, SectionHeading } from "../ui";
const names = (i: number) => services[i].items.map((x) => x.name);
const Tags = ({ i }: { i: number }) => <ul className="tags">{names(i).map((n) => <li key={n}>{n}</li>)}</ul>;

export function EditorMock() {
  return (
    <div className="ed" role="img" aria-label="Illustration of a manuscript with an editor's corrections and comments" data-inview>
      <div className="ed-bar" aria-hidden="true"><b>Chapter One</b><span><Bold size={14} /><Italic size={14} /></span><em>Suggesting</em></div>
      <div className="ed-page" aria-hidden="true">
        <p>The morning my father sold the house, he <del>said</del><ins>told us</ins> nothing would change.</p>
        <p>We believed him<del>, because that is what children do.</del><ins>. Children do.</ins> <mark>The road outside was already full of people who knew better.</mark></p>
        <p>I packed my notebooks first<ins>, before the clothes, before the plates.</ins></p>
      </div>
      <div className="ed-note" aria-hidden="true"><span className="ic"><MessageSquareText size={15} /></span><p><b>Editor</b>Lovely line. Shall we give it a paragraph of its own?</p></div>
      <div className="ed-note two" aria-hidden="true"><p><b>3 suggestions accepted</b></p></div>
    </div>
  );
}
export function PhoneMock() {
  const b = book("relationship-protocols");
  return (
    <div className="promo" role="img" aria-label="Illustration of a book promoted on social media and an author website">
      <div className="site-mock" aria-hidden="true"><div className="sm-top"><i /><i /><i /></div><div className="sm-body"><div><span>New book</span><b>{b.title}</b><small>{b.subtitle}</small><em>Read a sample</em></div><Book book={b} small decorative /></div></div>
      <div className="phone" aria-hidden="true"><div className="ph-in"><p className="ph-h"><i />{b.author}<small>Author</small></p><div className="ph-img"><Book book={b} small turn="flat" decorative /><span className="ph-play"><Play size={16} fill="currentColor" /></span></div><p className="ph-ic"><Heart size={18} /><MessageCircle size={18} /><Send size={18} /></p><p className="ph-c">Launch day. Thank you for walking with me.</p></div></div>
    </div>
  );
}
export default function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <SectionHeading label="Our services" title={<>Everything you need to publish an exceptional book.</>}>Choose the professional services you need at every stage of your publishing journey, from developing your manuscript to introducing your book to readers.</SectionHeading>
        <article className="stage" data-reveal>
          <div className="stage-set" aria-hidden="true">
            <img src="/images/services/book-stage.webp" alt="" width={1920} height={1088} loading="lazy" />
            <Book book={book("kannakanna")} className="b1" decorative /><Book book={book("unbound")} className="b2" decorative /><Book book={book("time-to-rise")} className="b3" decorative />
          </div>
          <div className="stage-t"><div><Label>Book design and production</Label><h3 className="h-card">{services[1].heading}</h3><p>{services[1].intro}</p><Tags i={1} /></div><Button href="/services/design-and-production/" tone="white">Explore Book Design</Button></div>
        </article>
        <div className="duo">
          <article className="svc svc-ed" data-reveal><EditorMock /><div className="svc-t"><h3 className="h-card">{services[0].heading}</h3><p>{services[0].intro}</p><Tags i={0} /><Button href="/services/editorial/" tone="navy">Explore Editorial Services</Button></div></article>
          <article className="svc svc-mk" data-reveal><PhoneMock /><div className="svc-t"><h3 className="h-card">{services[2].heading}</h3><Tags i={2} /><Button href="/services/marketing/" tone="navy">Explore Marketing Services</Button></div></article>
        </div>
        <article className="consult" data-reveal>
          <img src="/images/services/consultation.webp" alt="An editor and an author reading through a manuscript together at a table" width={1500} height={1125} loading="lazy" />
          <div className="consult-t"><Label>Consultation and author support</Label><h3 className="h-card">{services[3].heading}</h3><Tags i={3} /><Button href={wa("Hello Penstribe, I would like to speak with a publishing expert about my book.")} tone="white">Speak With a Publishing Expert</Button></div>
        </article>
      </div>
    </section>
  );
}
