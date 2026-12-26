import Catalogue from "@/components/Catalogue";
import { FinalCta } from "@/components/home/Rest";
import { PageHero } from "@/components/ui";
import { books } from "@/lib/books";
import { meta } from "@/lib/meta";
export const metadata = meta("Portfolio of Published Books", "Browse books published with Penstribe: faith, fiction, self help, young adult and professional titles by Nigerian authors.", "/portfolio/");
export default function Page() { return <><PageHero label="Our portfolio" title="The books, and the people who wrote them.">Faith, fiction, memoir and practical guidance from the authors in the Penstribe catalogue.</PageHero><section className="sec"><div className="wrap"><Catalogue books={books} /></div></section><FinalCta /></>; }
