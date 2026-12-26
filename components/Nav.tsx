"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { loginHref, nav, site, startHref } from "@/lib/site";
import { services } from "@/data/services";
import { A, Button } from "./ui";

export default function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  useEffect(() => { const f = () => setSolid(scrollY > 24); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(false); setDrop(false); }, [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const items = () => Array.from(menu.current?.querySelectorAll<HTMLElement>("a,button") ?? []);
    items()[0]?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); burger.current?.focus(); }
      if (e.key === "Tab") { const l = items(), a = document.activeElement; if (e.shiftKey && a === l[0]) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && a === l[l.length - 1]) { e.preventDefault(); l[0].focus(); } }
    };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [open]);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const logo = <img src="/images/brand/penstribe-logo.webp" alt="Penstribe Publishing House" width={720} height={360} />;
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className={`nav ${solid ? "solid" : ""}`}>
        <div className="nav-in">
          <Link href="/" className="logo" aria-label="Penstribe Publishing, home">{logo}</Link>
          <div className="switch" role="group" aria-label="Penstribe or Bookivo">
            <span aria-current="true">Penstribe</span>
            <a href={site.bookivo.url} target="_blank" rel="noopener" aria-label="Go to Bookivo, opens in a new tab"><i aria-hidden="true" /><span>Bookivo</span></a>
          </div>
          <nav className="nav-links" aria-label="Main">
            {nav.map((n) => n.label === "Services" ? (
              <div key={n.href} className="has-drop" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrop(false); }} onKeyDown={(e) => { if (e.key === "Escape") setDrop(false); }}>
                <Link href={n.href} className={active(n.href) ? "on" : ""}>{n.label}</Link>
                <button aria-label="Show services" aria-expanded={drop} onClick={() => setDrop(!drop)}><ChevronDown size={15} /></button>
                <div className={`drop ${drop ? "show" : ""}`}>{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}/`}><b>{s.name}</b><span>{s.short}</span></Link>)}</div>
              </div>
            ) : <Link key={n.href} href={n.href} className={active(n.href) ? "on" : ""} aria-current={active(n.href) ? "page" : undefined}>{n.label}</Link>)}
          </nav>
          <div className="nav-end">
            <A href={loginHref} className="login">Login</A>
            <Button href={startHref} tone="white" small className="nav-cta">Start Your Project</Button>
            <button ref={burger} className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Menu size={24} /></button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" ref={menu} className={`mm ${open ? "show" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <div className="mm-top"><Link href="/" className="logo" onClick={() => setOpen(false)}>{logo}</Link><button className="burger" aria-label="Close menu" onClick={() => { setOpen(false); burger.current?.focus(); }}><X size={24} /></button></div>
        <nav aria-label="Mobile">{nav.map((n, i) => <Link key={n.href} href={n.href} style={{ transitionDelay: `${60 + i * 35}ms` }} onClick={() => setOpen(false)} className={active(n.href) ? "on" : ""}>{n.label}<ArrowUpRight size={20} /></Link>)}</nav>
        <div className="mm-end"><Button href={startHref} tone="gold">Start Your Project</Button><Button href={loginHref} tone="line" arrow={false}>Login</Button><a href={site.bookivo.url} target="_blank" rel="noopener">Visit Bookivo</a></div>
      </div>
    </>
  );
}
