import Legal from "@/components/Legal";
import { PageHero } from "@/components/ui";
import rows from "@/data/royalty.json";
import { meta } from "@/lib/meta";
export const metadata = meta("Royalty Payment Policy", "How Penstribe Publishing House calculates and pays author royalties.", "/royalty-payment/");
export default function Page() { return <><PageHero label="Legal" title="Royalty Payment Policy" /><section className="sec"><div className="wrap narrow"><Legal rows={rows.slice(2)} /></div></section></>; }
