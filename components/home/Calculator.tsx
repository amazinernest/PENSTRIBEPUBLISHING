"use client";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { site, wa } from "@/lib/site";
const groups = [
  { t: "Editing", s: ["Developmental editing", "Copyediting", "Line editing", "Proofreading"] },
  { t: "Design and files", s: ["Cover design", "Interior formatting", "eBook formatting"] },
  { t: "Beyond the book", s: ["Book launch strategy", "Social media marketing", "Author website"] },
];
const sizes = [{ n: "5 × 8 in", w: 260 }, { n: "5.5 × 8.5 in", w: 300 }, { n: "6 × 9 in", w: 340 }];
export default function Calculator() {
  const [words, setWords] = useState(40000), [size, setSize] = useState(1), [copies, setCopies] = useState(0);
  const [sel, setSel] = useState<string[]>(["Copyediting", "Proofreading", "Cover design", "Interior formatting"]);
  const pages = Math.max(24, Math.round(words / sizes[size].w / 4) * 4);
  const list = useMemo(() => [...sel, ...(copies ? [`Printing, ${copies} copies`] : [])], [sel, copies]);
  const msg = `Hello Penstribe, please send me a price for my book.\n\nWord count: about ${words.toLocaleString("en-GB")}\nBook size: ${sizes[size].n}\nServices: ${list.join(", ") || "not sure yet"}`;
  const q = new URLSearchParams({ words: String(words), size: sizes[size].n, copies: String(copies), services: sel.join("|") });
  return (
    <div className="calc" data-reveal>
      <div className="calc-l">
        <div className="cf"><div className="cf-h"><label htmlFor="words">Manuscript length</label><output htmlFor="words">{words.toLocaleString("en-GB")} words</output></div><input id="words" type="range" min={5000} max={150000} step={1000} value={words} onChange={(e) => setWords(+e.target.value)} style={{ "--v": `${((words - 5000) / 145000) * 100}%` } as React.CSSProperties} /></div>
        {groups.map((g) => <fieldset key={g.t}><legend>{g.t}</legend><div className="chips">{g.s.map((s) => { const on = sel.includes(s); return <label key={s} className={on ? "on" : ""}><input type="checkbox" checked={on} onChange={() => setSel(on ? sel.filter((x) => x !== s) : [...sel, s])} />{on ? <Check size={15} strokeWidth={2.6} /> : <Plus size={15} />}{s}</label>; })}</div></fieldset>)}
        <div className="cf2"><fieldset><legend>Book size</legend><div className="seg">{sizes.map((s, i) => <label key={s.n} className={i === size ? "on" : ""}><input type="radio" name="size" checked={i === size} onChange={() => setSize(i)} />{s.n}</label>)}</div></fieldset>
          <div><p className="lg" id="cp">Printed copies</p><div className="step-n" role="group" aria-labelledby="cp"><button aria-label="Fewer copies" onClick={() => setCopies(Math.max(0, copies - 50))} disabled={!copies}><Minus size={16} /></button><output aria-live="polite">{copies || "None"}</output><button aria-label="More copies" onClick={() => setCopies(copies + 50)}><Plus size={16} /></button></div></div></div>
      </div>
      <aside className="calc-r" aria-label="Your selection">
        <p className="label">Your selection</p>
        <p className="calc-n"><b>{list.length}</b> {list.length === 1 ? "service" : "services"}</p>
        <ul>{list.map((s) => <li key={s}><Check size={15} strokeWidth={2.6} />{s}</li>)}{!list.length && <li className="none">Choose a service to begin.</li>}</ul>
        <dl><div><dt>Estimated length in print</dt><dd>about {pages} pages</dd></div><div><dt>Currency</dt><dd>Naira (₦)</dd></div><div><dt>To begin</dt><dd>60% minimum</dd></div></dl>
        {site.automate.live
          ? <a className="btn btn-gold" href={site.automate.url} target="_blank" rel="noopener"><span>Calculate My Publishing Cost</span><ArrowUpRight size={18} /></a>
          : <a className="btn btn-gold" href={wa(msg)} target="_blank" rel="noopener"><span>Get My Publishing Cost</span><ArrowUpRight size={18} /></a>}
        {site.automate.live
          ? <a className="calc-alt" href={wa(msg)} target="_blank" rel="noopener">Or send this selection to us on WhatsApp</a>
          : <a className="calc-alt" href={`/start/?${q}`}>Or start your project with this selection</a>}
      </aside>
    </div>
  );
}
