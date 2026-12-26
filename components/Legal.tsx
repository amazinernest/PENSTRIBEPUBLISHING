type Row = string[];
export default function Legal({ rows, promote }: { rows: Row[]; promote?: boolean }) {
  const out: React.ReactNode[] = []; let li: string[] = [];
  const flush = () => { if (li.length) out.push(<ul key={`u${out.length}`}>{li.map((t) => <li key={t}>{t}</li>)}</ul>); li = []; };
  rows.forEach(([k, t], i) => {
    const next = rows[i + 1]; const head = k === "li" && !/[.:]$/.test(t) && t.length < 70 && next && /[.:]$/.test(next[1]) && (promote || (next[0] === "li" && !next[1].startsWith("Your individual")));
    if (k === "li" && !head) { li.push(t); return; }
    flush(); if (k === "h") out.push(/^PART|^General|^Final/.test(t) ? <h2 key={i}>{t}</h2> : promote ? <h3 key={i}>{t}</h3> : <h2 key={i}>{t}</h2>); else if (head) out.push(<h3 key={i}>{t}</h3>); else out.push(<p key={i}>{t}</p>);
  }); flush();
  return <div className="prose legal">{out}</div>;
}
