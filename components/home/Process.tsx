"use client";
import { Check, FileText, MessageSquareText, UploadCloud } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { book } from "@/lib/books";
import { startHref } from "@/lib/site";
import { Book, Button } from "../ui";
export const steps = [
  { t: "Submit Your Project", d: "Tell us about your manuscript, publishing objectives, preferred services and proposed timeline.", v: "a manuscript being uploaded" },
  { t: "Get Instant Pricing", d: "Select the services you require and calculate your publishing costs using Penstribe Automate.", v: "a list of selected publishing services" },
  { t: "Track Your Progress", d: "Follow publishing milestones and communicate with the team responsible for your project.", v: "project milestones and their progress" },
  { t: "Review and Approve", d: "Review completed work, provide feedback and request revisions where necessary.", v: "a manuscript under review with a comment and approval buttons" },
  { t: "Launch Your Book", d: "Receive your completed publishing files and prepare to introduce your book to readers.", v: "a finished book ready to launch" },
];
export function StepVisual({ i }: { i: number }) {
  const Head = ({ a, b }: { a: string; b: string }) => <div className="sv-h"><small>{a}</small><b>{b}</b></div>;
  return (
    <div className={`sv glass sv-${i}`} role="img" aria-label={`Illustration of ${steps[i].v}`}><div aria-hidden="true">
      {i === 0 && <><Head a="Step 01" b="Your manuscript" /><div className="card"><div className="up"><UploadCloud size={26} strokeWidth={1.5} /><p>Add your final draft</p></div><div className="file"><FileText size={20} /><p><b>My manuscript.docx</b><span className="bar"><i /></span></p><Check size={16} strokeWidth={3} /></div></div></>}
      {i === 1 && <><Head a="Step 02" b="Your services" /><div className="card">{["Copyediting", "Cover design", "Interior formatting", "Book printing"].map((s, k) => <p className={`tg ${k < 3 ? "on" : ""}`} key={s}>{s}<i /></p>)}<p className="sum"><span>3 services selected</span><b>Priced in ₦</b></p></div></>}
      {i === 2 && <><Head a="Step 03" b="Your milestones" /><div className="card"><ol className="ms">{["Manuscript received", "Editing", "Cover design", "Formatting", "Final files"].map((s, k) => <li key={s} className={k < 2 ? "done" : k === 2 ? "now" : ""}><i>{k < 2 && <Check size={11} strokeWidth={3.5} />}</i>{s}</li>)}</ol></div></>}
      {i === 3 && <><Head a="Step 04" b="Your review" /><div className="card rv"><i /><i /><i className="hl" /><i /><i className="s" /><p className="cm"><MessageSquareText size={14} />Please keep this sentence as it was.</p><div><span>Request revision</span><span className="ok"><Check size={14} strokeWidth={3} />Approve</span></div></div></>}
      {i === 4 && <><Head a="Step 05" b="Your book" /><div className="sv-book"><Book book={book("interceding-with-love")} decorative /></div><div className="card ln"><Check size={16} strokeWidth={3} /><p><b>Your files are ready</b>Print and digital editions</p></div></>}
    </div></div>
  );
}
export default function Process({ heading = true }: { heading?: boolean }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const f = () => { const mid = innerHeight * 0.5; let k = 0; list.current?.querySelectorAll("li.step").forEach((l, i) => { if (l.getBoundingClientRect().top < mid) k = i; }); setOn(k); };
    f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, []);
  return (
    <section className="sec proc" id="process">
      <div className="wrap">
        {heading && <header className="sh sh-center" data-reveal><p className="label">How it works</p><h2 className="h-section">From manuscript to published book in five simple steps.</h2></header>}
        <div className="proc-g">
          <div className="proc-v"><img src="/images/backgrounds/reading-room.webp" alt="" width={1920} height={1088} loading="lazy" />{steps.map((s, i) => <div key={s.t} className={`pv ${i === on ? "on" : ""}`}><StepVisual i={i} /></div>)}<div className="pv-d" aria-hidden="true">{steps.map((s, i) => <i key={s.t} className={i === on ? "on" : ""} />)}</div></div>
          <div className="proc-s"><ol ref={list} style={{ "--p": on / (steps.length - 1) } as React.CSSProperties}>
            {steps.map((s, i) => <li key={s.t} className={`step ${i <= on ? "past" : ""} ${i === on ? "on" : ""}`}><span className="n">{`0${i + 1}`}</span><div><h3>{s.t}</h3><p>{s.d}</p><div className="step-v"><img src="/images/backgrounds/reading-room.webp" alt="" loading="lazy" width={1920} height={1088} /><StepVisual i={i} /></div></div></li>)}
          </ol><Button href={startHref} tone="navy">Start Your Publishing Journey</Button></div>
        </div>
      </div>
    </section>
  );
}
