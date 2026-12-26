import { featured } from "@/lib/books";
import { SectionHeading } from "../ui";
import Shelf from "./Shelf";
export default function Portfolio() {
  return <section className="sec sec-shelf" id="portfolio"><div className="wrap"><SectionHeading label="Our portfolio" title="Discover the books we have brought to life.">Explore a selection of books created in collaboration with authors who trusted Penstribe with their manuscripts.</SectionHeading></div><Shelf books={featured} /></section>;
}
