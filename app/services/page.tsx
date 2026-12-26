import { FinalCta } from "@/components/home/Rest";
import { EditorMock, PhoneMock } from "@/components/home/Services";
import { Button, PageHero } from "@/components/ui";
import { services } from "@/data/services";
import { meta } from "@/lib/meta";
export const metadata = meta("Professional Book Publishing Services", "Book editing, cover design, formatting, printing, marketing and publishing consultation in Nigeria. Choose one service or combine as many as your book needs.", "/services/");
const vis = [<div className="vis vis-ed" key="0"><EditorMock /></div>, <div className="vis" key="1"><img src="/images/services/print-workshop.webp" alt="A print technician checking freshly bound pages" width={1000} height={1200} loading="lazy" /></div>, <div className="vis vis-mk" key="2"><PhoneMock /></div>, <div className="vis" key="3"><img src="/images/services/consultation.webp" alt="An editor and author discussing a manuscript" width={1500} height={1125} loading="lazy" /></div>];
export default function Page() {
  return <><PageHero label="Publishing services" title="Choose one service, or the whole journey.">There are no fixed packages. Select what your book needs today and add more whenever you are ready.</PageHero>
    <div className="wrap srows">{services.map((s, i) => <section className={`srow ${i % 2 ? "flip" : ""}`} key={s.slug} data-reveal>{vis[i]}<div><h2 className="h-sub">{s.name}</h2><p className="lead">{s.intro}</p><ul className="ticks">{s.items.map((x) => <li key={x.name}>{x.name}</li>)}</ul><Button href={`/services/${s.slug}/`} tone="navy">{`Explore ${s.name}`}</Button></div></section>)}</div><FinalCta /></>;
}
