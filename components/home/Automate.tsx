import { Bell, Check, CreditCard, FileCheck2, FolderOpen, LayoutGrid, ListChecks, MessageSquareText, Receipt, UploadCloud, Milestone } from "lucide-react";
import { book } from "@/lib/books";
import { loginHref, startHref } from "@/lib/site";
import { Button, Label } from "../ui";
const f = [[UploadCloud, "Project submission", "Send your manuscript, goals and timeline in one place."], [Receipt, "Instant pricing", "See what each service costs before you commit."], [ListChecks, "Service selection", "Choose only what your book needs."], [Milestone, "Project tracking", "Follow every milestone as it is completed."], [MessageSquareText, "Editorial communication", "Talk directly with the people working on your book."], [FileCheck2, "Review and approval", "Approve finished work or ask for changes."], [CreditCard, "Payment management", "Pay in full, or start with 60 per cent."], [FolderOpen, "Completed deliverables", "Collect your finished files when the work is done."]] as const;
export default function Automate() {
  const c = book("deeper-roots");
  return (
    <section className="auto" id="automate">
      <div className="auto-sky"><img src="/images/backgrounds/pages-sky.webp" alt="" width={1920} height={1088} loading="lazy" /></div>
      <div className="wrap auto-in">
        <header className="sh sh-center" data-reveal><Label>Penstribe Automate</Label><h2 className="h-section">Manage your entire publishing project in one place.</h2><p className="lead">Submit your manuscript, select your services, review your costs and monitor your publishing progress through one convenient platform.</p><div className="btns"><Button href={startHref} tone="gold">Start a Project</Button><Button href={loginHref} tone="glass" arrow={false}>Log In to Your Dashboard</Button></div></header>
        <div className="dash-w" data-reveal>
          <div className="dash" role="img" aria-label="Illustration of a publishing project dashboard with sample data" data-inview><div aria-hidden="true">
            <aside><img src="/images/brand/penstribe-logo.webp" alt="" loading="lazy" width={720} height={360} />{[[LayoutGrid, "Overview"], [Milestone, "Milestones"], [MessageSquareText, "Messages"], [FolderOpen, "Files"], [CreditCard, "Payments"]].map(([I, t], i) => { const Ic = I as typeof LayoutGrid; return <span key={t as string} className={i === 0 ? "on" : ""}><Ic size={16} />{t as string}</span>; })}</aside>
            <div className="d-main">
              <div className="d-top"><p><small>Sample project</small><b>Overview</b></p><span className="pill">In progress</span></div>
              <div className="d-row"><div className="d-c d-prog"><small>Overall progress</small><b>62%</b><div className="bar"><i style={{ "--to": "62%" } as React.CSSProperties} /></div><div className="d-seg">{["Editing", "Design", "Formatting", "Print"].map((s, i) => <span key={s} className={["a", "b", "", ""][i]}>{s}</span>)}</div></div><div className="d-c d-cov"><img src={`/images/books/${c.slug}-sm.webp`} alt="" loading="lazy" width={360} height={540} /><p><small>Cover design</small><b>Version 2</b><span>Ready for review</span></p></div></div>
              <div className="d-row two"><div className="d-c"><small>Milestones</small>{[["Manuscript received", 2], ["Copyediting", 2], ["Cover design", 1], ["Interior formatting", 0]].map(([t, s]) => <p className="d-m" key={t}><i className={["", "now", "done"][s as number]}>{s === 2 && <Check size={11} strokeWidth={3.5} />}</i>{t}<em>{["Pending", "In review", "Approved"][s as number]}</em></p>)}</div><div className="d-c d-msg"><small>Messages</small><p>The second cover option is uploaded. Tell us what you think.</p><p className="me">I love the tree. Please go with this one.</p></div></div>
            </div></div>
          </div>
          <div className="phone a-ph" aria-hidden="true"><div className="ph-in"><p className="ap-h"><small>Cover design</small><b>Ready for you</b></p><img src={`/images/books/${c.slug}-sm.webp`} alt="" loading="lazy" width={360} height={540} /><span className="ap-ok"><Check size={14} strokeWidth={3} />Approve</span><span className="ap-no">Request revision</span></div></div>
          <div className="glass a-note" aria-hidden="true"><span className="ic"><Bell size={16} /></span><p><b>Copyediting approved</b>Your next stage has started</p></div>
        </div>
        <p className="cap">Illustration with sample data</p>
        <ul className="auto-f">{f.map(([I, t, d]) => <li key={t} data-reveal><I size={20} strokeWidth={1.6} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </div>
    </section>
  );
}
