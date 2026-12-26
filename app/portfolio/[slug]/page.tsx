import { FinalCta } from "@/components/home/Rest";
import { Book, Button } from "@/components/ui";
import { books, book } from "@/lib/books";
import { meta } from "@/lib/meta";
import { site, startHref, wa } from "@/lib/site";
import Link from "next/link";
export const dynamicParams = false;
export const generateStaticParams = () => books.map((b) => ({ slug: b.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const b = book((await params).slug); return meta(`${b.title}${b.author ? ` by ${b.author}` : ""}`, b.description || `${b.title}${b.author ? ` by ${b.author}` : ""}, from the Penstribe Publishing portfolio.`, `/portfolio/${b.slug}/`, `/images/books/${b.slug}.webp`); }
export default async function Page({ params }: P) {
  const b = book((await params).slug); const i = books.indexOf(b);
  const more = [1, 2, 3, 4].map((k) => books[(i + k) % books.length]);
  const ld = { "@context": "https://schema.org", "@type": "Book", name: b.title, ...(b.author ? { author: { "@type": "Person", name: b.author } } : {}), ...(b.description ? { description: b.description } : {}), ...(b.genre ? { genre: b.genre } : {}), image: `${site.url}/images/books/${b.slug}.webp` };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <section className="bookpage"><div className="wrap"><p className="crumb"><Link href="/portfolio/">Portfolio</Link><span aria-hidden="true">/</span>{b.title}</p><div className="bp"><div className={`bp-c ${b.kind}`}>{b.kind === "flat" ? <Book book={b} eager /> : <img src={`/images/books/${b.slug}.webp`} alt={`${b.title}, book cover`} width={b.w} height={b.h} />}</div>
      <div>{b.genre && <p className="label">{b.genre}</p>}<h1 className="h-section">{b.title}</h1>{b.subtitle && <p className="lead">{b.subtitle}</p>}{b.author && <p className="bp-a">{b.author}</p>}{b.description && <p className="bp-d">{b.description}</p>}<div className="btns"><Button href={wa(`Hello Penstribe, I would like to ask about the book "${b.title}".`)} tone="navy">Ask about this book</Button><Button href={startHref} tone="line" arrow={false}>Publish your own</Button></div></div></div></div></section>
    <section className="sec sec-tint"><div className="wrap"><h2 className="h-sub">More from the portfolio</h2><ul className="cat four">{more.map((m) => <li key={m.slug}><Link href={`/portfolio/${m.slug}/`}>{m.kind === "flat" ? <span className="cat-b"><Book book={m} small decorative /></span> : <span className="cat-b photo"><img src={`/images/books/${m.slug}-sm.webp`} alt="" width={m.w} height={m.h} loading="lazy" /></span>}<b>{m.title}</b><span>{m.author}</span></Link></li>)}</ul></div></section><FinalCta /></>;
}
