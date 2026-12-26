"use client";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import { site, wa } from "@/lib/site";
const all = services.map((s) => ({ t: s.name, i: s.items.map((x) => x.name) }));
const alias: Record<string, string> = { "Cover design": "Custom book cover design", "Author website": "Author website development" };
export default function ProjectForm({ brief = true }: { brief?: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const [sel, setSel] = useState<string[]>([]), [err, setErr] = useState<Record<string, string>>({}), [sent, setSent] = useState("");
  const [words, setWords] = useState(""), [notes, setNotes] = useState("");
  useEffect(() => { const q = new URLSearchParams(location.search); const s = q.get("services"); if (s) setSel(s.split("|").map((x) => alias[x] ?? x).concat(Number(q.get("copies")) ? ["Book printing"] : [])); if (q.get("words")) setWords(q.get("words")!); if (Number(q.get("copies"))) setNotes(`Printed copies: ${q.get("copies")}. Book size: ${q.get("size")}.`); }, []);
  const send = (how: "wa" | "mail") => {
    const d = Object.fromEntries(new FormData(form.current!)) as Record<string, string>; const e: Record<string, string> = {};
    if (!d.name?.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email ?? "")) e.email = "Enter an email address, such as name@example.com.";
    if (!brief && !d.notes?.trim()) e.notes = "Write your message.";
    setErr(e); const first = Object.keys(e)[0]; if (first) { (form.current!.elements.namedItem(first) as HTMLElement).focus(); return; }
    const rows = [["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Working title", d.title], ["Genre", d.genre], ["Word count", d.words], ["Manuscript stage", d.stage], ["Services", sel.join(", ")], ["Preferred timeline", d.timeline], [brief ? "Notes" : "Message", d.notes]].filter(([, v]) => v?.trim());
    const text = `${brief ? "New publishing project" : "Website enquiry"}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
    if (how === "wa") { window.open(wa(text), "_blank", "noopener"); setSent("Your message is ready in WhatsApp. Press send there to deliver it to our team."); }
    else { location.href = `mailto:${site.email}?subject=${encodeURIComponent(brief ? `New project: ${d.title || d.name}` : `Enquiry from ${d.name}`)}&body=${encodeURIComponent(text)}`; setSent("Your message is ready in your email app. Press send there to deliver it to our team."); }
  };
  const F = (name: string, label: string, p: Record<string, unknown> = {}) => <div className="fld"><label htmlFor={name}>{label}</label><input id={name} name={name} aria-invalid={!!err[name]} aria-describedby={err[name] ? `${name}-e` : undefined} {...p} />{err[name] && <p className="fe" id={`${name}-e`}>{err[name]}</p>}</div>;
  return (
    <form ref={form} className="pform" noValidate onSubmit={(e) => { e.preventDefault(); send("wa"); }}>
      <fieldset><legend>About you</legend><div className="g2">{F("name", "Full name", { autoComplete: "name" })}{F("email", "Email address", { type: "email", autoComplete: "email" })}{F("phone", "Phone number (optional)", { type: "tel", autoComplete: "tel" })}</div></fieldset>
      {brief && <><fieldset><legend>Your manuscript</legend><div className="g2">{F("title", "Working title (optional)")}{F("genre", "Genre or subject (optional)")}{F("words", "Approximate word count (optional)", { inputMode: "numeric", value: words, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setWords(e.target.value) })}
        <div className="fld"><label htmlFor="stage">Where are you now?</label><select id="stage" name="stage" defaultValue="Final draft ready"><option>Final draft ready</option><option>Draft in progress</option><option>Idea stage</option><option>Already published</option></select></div></div></fieldset>
        <fieldset><legend>Services you need</legend>{all.map((g) => <div className="sg" key={g.t}><p>{g.t}</p><div className="chips">{g.i.map((s) => { const on = sel.includes(s); return <label key={s} className={on ? "on" : ""}><input type="checkbox" checked={on} onChange={() => setSel(on ? sel.filter((x) => x !== s) : [...sel, s])} />{on && <Check size={15} strokeWidth={2.6} />}{s}</label>; })}</div></div>)}</fieldset></>}
      <fieldset><legend>{brief ? "Goals and timing" : "Your message"}</legend>{brief && F("timeline", "When would you like your book ready? (optional)")}<div className="fld"><label htmlFor="notes">{brief ? "Anything else we should know? (optional)" : "How can we help?"}</label><textarea id="notes" name="notes" rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} aria-invalid={!!err.notes} aria-describedby={err.notes ? "notes-e" : undefined} />{err.notes && <p className="fe" id="notes-e">{err.notes}</p>}</div></fieldset>
      <div className="btns"><button type="submit" className="btn btn-navy"><span>Send on WhatsApp</span><ArrowUpRight size={18} /></button><button type="button" className="btn btn-line" onClick={() => send("mail")}><Mail size={18} /><span>Send by email</span></button></div>
      <p className="fsent" role="status">{sent}</p>
    </form>
  );
}
