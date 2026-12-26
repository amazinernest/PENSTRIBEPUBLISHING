"use client";
import { Pause, Play } from "lucide-react";
import { useState, type ReactNode } from "react";
export default function Marquee({ a, b }: { a: ReactNode; b?: ReactNode }) {
  const [stop, setStop] = useState(false);
  const Row = ({ c, rev }: { c: ReactNode; rev?: boolean }) => <div className={`mq ${rev ? "rev" : ""}`}><div>{c}</div><div aria-hidden="true">{c}</div><div aria-hidden="true">{c}</div></div>;
  return <div className={`mqs ${stop ? "stop" : ""}`}><Row c={a} />{b && <div aria-hidden="true"><Row c={b} rev /></div>}<button className="mq-btn" onClick={() => setStop(!stop)} aria-label={stop ? "Play movement" : "Pause movement"}>{stop ? <Play size={14} /> : <Pause size={14} />}</button></div>;
}
