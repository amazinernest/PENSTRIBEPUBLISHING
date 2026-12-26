import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { Book as B } from "@/lib/books";

const isExternal = (h: string) => /^(https?:|mailto:|tel:)/.test(h);

export function A({ href, children, className, ...rest }: { href: string; children: ReactNode; className?: string; [k: string]: unknown }) {
  if (isExternal(href)) {
    const web = href.startsWith("http");
    return <a href={href} className={className} {...(web ? { target: "_blank", rel: "noopener" } : {})} {...rest}>{children}</a>;
  }
  return <Link href={href} className={className} {...rest}>{children}</Link>;
}

export function Button({ href, children, tone = "navy", arrow = true, small, className = "" }: { href: string; children: ReactNode; tone?: "navy" | "white" | "gold" | "glass" | "line"; arrow?: boolean; small?: boolean; className?: string }) {
  return (
    <A href={href} className={`btn btn-${tone} ${small ? "btn-sm" : ""} ${className}`}>
      <span>{children}</span>
      {arrow && <span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={2} /><ArrowUpRight size={18} strokeWidth={2} /></span>}
    </A>
  );
}

export function Label({ children }: { children: ReactNode }) { return <p className="label">{children}</p>; }

export function SectionHeading({ label, title, children, align = "center", as: Tag = "h2" }: { label?: string; title: ReactNode; children?: ReactNode; align?: "center" | "left"; as?: "h1" | "h2" }) {
  return (
    <header className={`sh sh-${align}`} data-reveal>
      {label && <Label>{label}</Label>}
      <Tag className="h-section">{title}</Tag>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

/** A physical book drawn from a flat cover: front board, page block and back board in real 3D. */
export function Book({ book, small, turn = "pages", style, eager, className = "", decorative }: { book: B; small?: boolean; turn?: "pages" | "spine" | "flat"; style?: CSSProperties; eager?: boolean; className?: string; decorative?: boolean }) {
  return (
    <span className={`book turn-${turn} ${className}`} style={{ "--ar": `${book.w} / ${book.h}`, "--spine": book.spine, ...style } as CSSProperties}>
      <span className="book-in">
        <span className="book-back" />
        <span className="book-pages" />
        <span className="book-spine" />
        <span className="book-front">
          <img src={`/images/books/${book.slug}${small ? "-sm" : ""}.webp`} width={book.w} height={book.h} loading={eager ? "eager" : "lazy"} decoding="async" alt={decorative ? "" : `Cover of ${book.title}${book.author ? ` by ${book.author}` : ""}`} />
        </span>
      </span>
    </span>
  );
}

export function Glass({ children, className = "", ...r }: { children: ReactNode; className?: string; [k: string]: unknown }) { return <div className={`glass ${className}`} {...r}>{children}</div>; }

export function PageHero({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <img src="/images/backgrounds/pages-sky.webp" alt="" className="page-hero-bg" width={1920} height={1088} />
      <div className="wrap"><Label>{label}</Label><h1 className="h-page">{title}</h1>{children && <p className="lead">{children}</p>}</div>
    </section>
  );
}
