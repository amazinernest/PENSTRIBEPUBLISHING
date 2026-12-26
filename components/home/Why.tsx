import { HandCoins, Layers, UserRoundCheck } from "lucide-react";
import { book } from "@/lib/books";
import { startHref } from "@/lib/site";
import { Book, Button, Label } from "../ui";
export default function Why() {
  return (
    <section className="sec why">
      <div className="wrap">
        <div className="why-a">
          <div className="why-l"><header className="sh sh-left" data-reveal><Label>Why Penstribe</Label><h2 className="h-section">A publishing partner invested in your success.</h2></header><Button href={startHref} tone="navy">Start Your Project</Button>
            <ul>{([[UserRoundCheck, "Personalised publishing support", "You talk directly with the people assigned to your book, from the first question to launch week."], [HandCoins, "Transparent pricing", "Every service has its own price in naira. There are no hidden fees and no surprise charges."], [Layers, "Flexible service selection", "Take one service or all of them. There are no fixed packages, so you pay only for what your book needs."]] as const).map(([I, t, d]) => <li key={t} data-reveal><I size={22} strokeWidth={1.5} aria-hidden="true" /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul></div>
          <div className="why-r" data-reveal><img src="/images/backgrounds/pedestal.webp" alt="" width={1200} height={1440} loading="lazy" /><Book book={book("interceding-with-love")} decorative /></div>
        </div>
        <div className="why-b">
          <article className="wb-1" data-reveal><img src="/images/services/print-workshop.webp" alt="A print technician checking a stack of freshly bound pages beside a press" width={1000} height={1200} loading="lazy" /><div><h3 className="h-card">Quality book production</h3><p>Covers, interiors and print handled by one team, so the book in your hand matches the one you approved.</p></div></article>
          <article className="wb-2" data-reveal><p className="big">Yours</p><h3>You keep the rights</h3><p>Once your fees are paid in full, the finished files belong to you and your ISBN is registered in your name.</p></article>
          <article className="wb-3" data-reveal><p className="big">2</p><h3>Revisions with every service</h3><p>Two rounds of changes are included with each service you choose.</p></article>
        </div>
      </div>
    </section>
  );
}
