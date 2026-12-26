import { FaqList, FinalCta } from "@/components/home/Rest";
import { Button, PageHero } from "@/components/ui";
import { faqs } from "@/data/faqs";
import { meta } from "@/lib/meta";
import { wa } from "@/lib/site";
export const metadata = meta("Frequently Asked Questions", "Answers about submitting a manuscript, publishing costs, timelines, revisions, printing, marketing and Bookivo.", "/faqs/");
export default function Page() { const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }; return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><PageHero label="FAQs" title="Questions about publishing your book?" /><section className="sec"><div className="wrap faq-g"><div><h2 className="h-sub">Still unsure?</h2><p className="lead">Ask us directly and a member of the team will reply.</p><Button href={wa("Hello Penstribe, I have a question about publishing my book.")} tone="line">Ask on WhatsApp</Button></div><FaqList /></div></section><FinalCta /></>; }
