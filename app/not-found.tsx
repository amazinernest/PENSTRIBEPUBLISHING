import { Button, PageHero } from "@/components/ui";
export const metadata = { title: "Page Not Found", robots: { index: false } };
export default function NotFound() { return <PageHero label="Page not found" title="This page is not in the book."><span>The address may have changed. Try one of these instead.</span><span className="btns"><Button href="/" tone="gold">Go to the homepage</Button><Button href="/portfolio/" tone="glass" arrow={false}>Browse the portfolio</Button></span></PageHero>; }
