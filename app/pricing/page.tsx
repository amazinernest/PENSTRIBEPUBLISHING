import Calculator from "@/components/home/Calculator";
import { FaqList, FinalCta } from "@/components/home/Rest";
import { Label, PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
export const metadata = meta("Pricing", "How much does it cost to publish a book in Nigeria? Choose the services you need and receive a clear price in naira before you begin.", "/pricing/");
export default function Page() {
  return <><PageHero label="Pricing" title="Know what your book will cost before you begin.">No packages and no hidden fees. Build your selection below and receive a price for exactly that.</PageHero><section className="sec dots"><div className="wrap"><Calculator /></div></section>
    <section className="sec"><div className="wrap split"><div data-reveal><Label>How payment works</Label><h2 className="h-sub">Clear terms from the first day.</h2></div><dl className="lines" data-reveal>{[["Pay in full, or begin with 60 per cent", "The remaining 40 per cent is due before your finished book is delivered."], ["Two revisions included", "Every service you choose comes with two rounds of revision. Additional rounds are charged."], ["Refunds", "You can request a full refund within 24 hours of payment if work has not started. After that, refunds depend on the work completed. Projects past the halfway point cannot be refunded."], ["Books already published", "Free corrections are available for one week after publication. Later changes carry a charge."]].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
    <section className="sec sec-tint"><div className="wrap faq-g"><div><Label>FAQs</Label><h2 className="h-sub">Before you decide</h2></div><FaqList open={1} /></div></section><FinalCta /></>;
}
