/**
 * One place for every business detail and outside destination.
 *
 * automate.live: penstribeautomate.com did not resolve when this site was built
 * (26 December 2026). While it is false, every "Start Your Project" button opens
 * the on-site project form, which sends the brief to Penstribe by WhatsApp or email.
 * Set it to true once the domain is back and every button switches to it.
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
  automate: { url: "https://penstribeautomate.com/", live: false },
  bookivo: { url: "https://www.bookivoapp.com/", signup: "https://www.bookivoapp.com/signup", login: "https://www.bookivoapp.com/signin" },
  /** Add profile URLs here and the icons appear in the footer. The old site showed icons with no links behind them. */
  social: { facebook: "", x: "", instagram: "" },
};
export const startHref = site.automate.live ? site.automate.url : "/start/";
export const loginHref = site.automate.live ? site.automate.url : "/author-login/";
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
