import Hero from "@/components/home/Hero";
import Trust from "@/components/home/Trust";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Automate from "@/components/home/Automate";
import Why from "@/components/home/Why";
import { Bookivo, Faq, FinalCta, Pricing, Testimonials } from "@/components/home/Rest";
import { meta } from "@/lib/meta";
export const metadata = { ...meta("Penstribe Publishing | Book Publishing Company in Nigeria", "Professional book publishing services in Nigeria: manuscript editing, book cover design, formatting, printing and marketing for authors, churches, universities and leaders.", "/"), title: { absolute: "Penstribe Publishing | Book Publishing Company in Nigeria" } };
export default function Home() { return <><Hero /><Trust /><Services /><Portfolio /><Process /><Automate /><Why /><Pricing /><Testimonials /><Bookivo /><Faq /><FinalCta /></>; }
