import Legal from "@/components/Legal";
import { PageHero } from "@/components/ui";
import rows from "@/data/terms.json";
import { meta } from "@/lib/meta";
export const metadata = meta("Terms and Conditions", "The terms that apply to Penstribe Publishing House services.", "/terms-and-conditions/");
export default function Page() { return <><PageHero label="Legal" title="Terms and Conditions" /><section className="sec"><div className="wrap narrow"><Legal rows={rows.slice(2)} promote /></div></section></>; }
