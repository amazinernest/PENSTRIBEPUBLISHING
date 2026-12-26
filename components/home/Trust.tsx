import { Building2, Church, Feather, GraduationCap, Lightbulb } from "lucide-react";
import Marquee from "./Marquee";
const who = [[Church, "Churches and Ministries"], [GraduationCap, "Universities and Academics"], [Building2, "Corporate Leaders"], [Feather, "Independent Authors"], [Lightbulb, "Professionals and Thought Leaders"]] as const;
export default function Trust() {
  const row = (o: number) => [...who.slice(o), ...who.slice(0, o)].map(([I, t]) => <span className="who" key={t}><I size={24} strokeWidth={1.5} aria-hidden="true" />{t}</span>);
  return (
    <section className="trust dots">
      <div className="wrap">
        <div className="trust-grid" data-reveal>
          <div className="trust-l"><h2>Trusted by authors <span>across diverse professions and communities.</span></h2></div>
          <div className="trust-r"><Marquee a={row(0)} b={row(2)} /></div>
        </div>
        <dl className="stats">
          <div><dt>Books published</dt><dd><span data-count="100">100</span>+</dd></div>
          <div><dt>Authors served</dt><dd><span data-count="50">50</span>+</dd></div>
          <div><dt>Hours to a first response</dt><dd><span data-count="24">24</span></dd></div>
        </dl>
      </div>
    </section>
  );
}
