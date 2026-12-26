import Process from "@/components/home/Process";
import { FaqList, FinalCta } from "@/components/home/Rest";
import { Label, PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
export const metadata = meta("Our Publishing Process", "How to publish a book with Penstribe in five steps: submit your project, get pricing, track progress, review and approve, then launch.", "/process/");
export default function Page() {
  return <><PageHero label="How it works" title="From manuscript to published book in five simple steps.">You always know what is happening, what comes next and what it costs.</PageHero><Process heading={false} />
    <section className="sec sec-tint"><div className="wrap split"><div data-reveal><Label>Before you begin</Label><h2 className="h-sub">A few things that keep your project moving.</h2></div><dl className="lines" data-reveal>{[["Send your final draft", "Once work begins we can accept outstanding material only once, so finish your changes before you submit."], ["Plan around your timeline", "Your timeline depends on the services you select and is shown before work starts. It cannot be shortened later."], ["Two revisions per service", "Gather your comments together so that each round counts. Extra rounds carry a charge."], ["Payment", "Pay in full before work starts, or pay at least 60 per cent first and the balance before final delivery."]].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
    <section className="sec"><div className="wrap faq-g"><div><Label>FAQs</Label><h2 className="h-sub">Common questions</h2></div><FaqList open={2} /></div></section><FinalCta /></>;
}
