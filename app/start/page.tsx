import ProjectForm from "@/components/ProjectForm";
import { PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";
export const metadata = meta("Start Your Project", "Tell Penstribe about your manuscript, the services you need and your timeline. We respond within 24 hours.", "/start/");
export default function Page() { return <><PageHero label="Start your project" title="Tell us about your book.">Share what you have and what you need. We review every project and respond within 24 hours.</PageHero><section className="sec"><div className="wrap formg"><ProjectForm /><aside className="fa"><h2>What happens next</h2><ol><li>We read your brief and reply within 24 hours.</li><li>You receive a price for the services you selected.</li><li>You approve it, make your first payment and share your final draft.</li></ol><p>There is no need to send your manuscript yet. We will ask for it once your price is agreed.</p><p>Prefer to talk? Call <a href={site.phoneHref}>{site.phoneDisplay}</a>.</p></aside></div></section></>; }
