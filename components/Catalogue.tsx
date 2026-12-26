"use client";
import Link from "next/link";
import { useState } from "react";
import type { Book as B } from "@/lib/books";
import { Book } from "./ui";
export default function Catalogue({ books }: { books: B[] }) {
  const genres = ["All", ...Array.from(new Set(books.map((b) => b.genre).filter(Boolean))).sort()];
  const [g, setG] = useState("All"), [q, setQ] = useState("");
  const list = books.filter((b) => (g === "All" || b.genre === g) && `${b.title} ${b.author}`.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").includes(q.trim().toLowerCase()));
  return <><div className="cat-ctl"><div className="seg wrapseg" role="group" aria-label="Filter by genre">{genres.map((x) => <button key={x} aria-pressed={x === g} className={x === g ? "on" : ""} onClick={() => setG(x)}>{x}</button>)}</div><input type="search" placeholder="Search title or author" aria-label="Search title or author" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    <p className="cat-n" aria-live="polite">{list.length} {list.length === 1 ? "book" : "books"}</p>
    <ul className="cat">{list.map((b) => <li key={b.slug}><Link href={`/portfolio/${b.slug}/`}>{b.kind === "flat" ? <span className="cat-b"><Book book={b} small decorative /></span> : <span className="cat-b photo"><img src={`/images/books/${b.slug}-sm.webp`} alt="" width={b.w} height={b.h} loading="lazy" /></span>}<b>{b.title}</b><span>{b.author}</span></Link></li>)}</ul>{!list.length && <p className="cat-0">No books match that search. Try another title or choose All.</p>}</>;
}
