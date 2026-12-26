"use client";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Book as B } from "@/lib/books";
import { wa } from "@/lib/site";
import { Book, Button } from "../ui";
export default function Shelf({ books }: { books: B[] }) {
  const rail = useRef<HTMLUListElement>(null), dlg = useRef<HTMLDialogElement>(null);
  const [sel, setSel] = useState<B | null>(null);
  const [end, setEnd] = useState<"start" | "" | "end">("start");
  const go = (d: number) => rail.current?.scrollBy({ left: d * Math.min(rail.current.clientWidth * 0.7, 720), behavior: "smooth" });
  const open = (b: B) => { setSel(b); dlg.current?.showModal(); };
  return (
    <>
      <ul className="shelf" ref={rail} tabIndex={0} aria-label="Selected books" onScroll={(e) => { const r = e.currentTarget; setEnd(r.scrollLeft < 8 ? "start" : r.scrollLeft + r.clientWidth > r.scrollWidth - 8 ? "end" : ""); }}>
        {books.map((b) => <li key={b.slug}><button onClick={() => open(b)} aria-label={`Preview ${b.title} by ${b.author}`}><Book book={b} small decorative /><span className="shelf-t"><b>{b.title}</b><span>{b.author}</span></span></button></li>)}
      </ul>
      <div className="wrap shelf-ctl"><div><button onClick={() => go(-1)} disabled={end === "start"} aria-label="Previous books"><ArrowLeft size={20} /></button><button onClick={() => go(1)} disabled={end === "end"} aria-label="More books"><ArrowRight size={20} /></button></div><Button href="/portfolio/" tone="navy">View Full Portfolio</Button></div>
      <dialog ref={dlg} className="bookdlg" aria-label={sel ? sel.title : "Book preview"} onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}>
        {sel && <div className="bd"><button className="bd-x" aria-label="Close preview" onClick={() => dlg.current?.close()}><X size={20} /></button>
          <div className="bd-c"><Book book={sel} /></div>
          <div className="bd-t">{sel.genre && <p className="label">{sel.genre}</p>}<h3>{sel.title}</h3>{sel.subtitle && <p className="bd-s">{sel.subtitle}</p>}<p className="bd-a">{sel.author}</p>{sel.description && <p>{sel.description}</p>}
            <div className="btns"><Button href={`/portfolio/${sel.slug}/`} tone="navy" small>Book details</Button><Button href={wa(`Hello Penstribe, I would like to ask about the book "${sel.title}".`)} tone="line" small arrow={false}>Ask about this book</Button></div></div></div>}
      </dialog>
    </>
  );
}
