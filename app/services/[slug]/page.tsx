import { FinalCta } from "@/components/home/Rest";
import { Button, Label, PageHero } from "@/components/ui";
import { services } from "@/data/services";
import { meta } from "@/lib/meta";
import { site, startHref, wa } from "@/lib/site";
import Link from "next/link";
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; const v = services.find((x) => x.slug === slug)!; return meta(v.name, v.meta, `/services/${v.slug}/`); }
const id = (t: string) => t.toLowerCase().replace(/\s+/g, "-");
export default async function Page({ params }: P) {
  const { slug } = await params; const s = services.find((x) => x.slug === slug)!;
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.meta, areaServed: "NG", provider: { "@type": "Organization", name: site.name, url: site.url } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><PageHero label={s.name} title={s.heading}>{s.intro}</PageHero>
    <section className="sec"><div className="wrap split"><div className="stick" data-reveal><Label>What is included</Label><h2 className="h-sub">Pick what your book needs.</h2><div className="btns"><Button href={startHref} tone="navy">Start Your Project</Button></div></div><dl className="lines">{s.items.map((x) => <div key={x.name} id={id(x.name)} data-reveal><dt>{x.name}</dt><dd>{x.text}</dd></div>)}</dl></div></section>
    <section className="sec sec-tint"><div className="wrap split"><div data-reveal><Label>Is this for you?</Label><h2 className="h-sub">This service suits you if</h2></div><div data-reveal><ul className="ticks big">{s.forWhom.map((x) => <li key={x}>{x}</li>)}</ul><p className="note">Each service includes two revisions. Your price and timeline are shown before work begins.</p><Button href={wa(`Hello Penstribe, I would like to ask about ${s.name.toLowerCase()}.`)} tone="line">Ask on WhatsApp</Button></div></div></section>
    <nav className="sec wrap others" aria-label="Other services"><h2 className="h-sub">Other services</h2><ul>{services.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link href={`/services/${x.slug}/`}><b>{x.name}</b><span>{x.short}</span></Link></li>)}</ul></nav><FinalCta /></>;
}
