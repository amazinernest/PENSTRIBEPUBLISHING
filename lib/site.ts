/**
 * One place for every business detail and outside destination.
 *
 * automate: projects start on Penstribe Automate. Because the address did not answer on
 * 27 December 2026, visitors' browsers check it (see components/Motion.tsx). When it answers over
 * HTTPS, every "Start Your Project" and pricing button opens it. When it does not, the buttons
 * use the on-site form at /start/. Set `live` to true to skip the check and always link to it.
 */
export const site = {
  name: "Penstribe Publishing",
  legalName: "Penstribe Publishing House",
  rc: "RC 7928557",
  url: "https://penstribepublishing.com",
  email: "hello@penstribepublishing.com",
  royaltiesEmail: "royalties@penstribepublishing.com",
  phoneDisplay: "+234 911 168 7995",
  phoneHref: "tel:+2349111687995",
  whatsapp: "https://wa.me/2349111687995",
  automate: { url: "https://penstribeautomate.tech/", live: false },
  /** Add profile URLs here and the icons appear in the footer. The old site showed icons with no links behind them. */
  social: { facebook: "", x: "", instagram: "" },
};
export const startHref = site.automate.live ? site.automate.url : "/start/";
export const wa = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Our Process", href: "/process/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Contact", href: "/contact/" },
];
