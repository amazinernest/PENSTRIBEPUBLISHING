import { Bell, Check, Clock, PenLine, Loader } from "lucide-react";
import { book } from "@/lib/books";
import { startHref } from "@/lib/site";
import { Book, Button, Glass } from "../ui";
export default function Hero() {
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 760px)" srcSet="/images/hero/hero-author-mobile.webp" />
        <img className="hero-bg" src="/images/hero/hero-author.webp" srcSet="/images/hero/hero-author-1440.webp 1440w, /images/hero/hero-author.webp 2440w" sizes="130vw" width={2440} height={1278} alt="An author in a cream blazer holding her hardcover book against an evening sky" fetchPriority="high" />
      </picture>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="badge h1a"><PenLine size={15} aria-hidden="true" />Professional publishing services</p>
          <h1>{["Your story", "deserves to be", "published."].map((l, i) => <span className="line" key={l}><span style={{ animationDelay: `${0.35 + i * 0.11}s` }}>{l} </span></span>)}</h1>
          <p className="hero-p h1c">From your first draft to your finished book, Penstribe provides expert editing, thoughtful design, professional printing and publishing support to help you reach your readers.</p>
          <div className="btns h1d"><Button href={startHref} tone="gold">Start Your Project</Button><Button href="/services/" tone="glass" arrow={false}>Explore Our Services</Button></div>
        </div>
        <Glass className="hero-panel" role="img" aria-label="Illustration of a publishing project: manuscript submitted, editing completed, cover design in progress, final review pending">
          <div className="card hp-1" aria-hidden="true">
            <p className="hp-t"><span>Project progress</span><b>Sample</b></p>
            <ul>
              <li className="done"><Check size={13} strokeWidth={3} />Manuscript submitted</li>
              <li className="done"><Check size={13} strokeWidth={3} />Editing completed</li>
              <li className="now"><Loader size={13} strokeWidth={2.5} />Cover design in progress</li>
              <li><Clock size={13} strokeWidth={2.5} />Final review pending</li>
            </ul>
            <div className="bar"><i style={{ "--to": "62%" } as React.CSSProperties} /></div>
          </div>
          <div className="hp-book" aria-hidden="true"><Book book={book("deeper-roots")} eager small decorative /></div>
          <div className="card hp-2" aria-hidden="true"><span className="ic"><Bell size={17} /></span><p><b>Your book cover is ready for review.</b><span>Just now</span></p></div>
        </Glass>
      </div>
    </section>
  );
}
