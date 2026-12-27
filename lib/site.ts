/**
 * One place for every business detail and outside destination.
 *
 * automate: every "Start Your Project" and pricing button opens Penstribe Automate.
 * If it is ever down for long, set `live` to false and the buttons use the form at /start/.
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
  automate: { url: "https://penstribeautomates.tech/", live: true },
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
