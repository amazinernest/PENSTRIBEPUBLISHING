# Penstribe Publishing website

Next.js 16, React 19 and TypeScript, exported as plain static files. It runs on any host and needs no server or database.

## Put it online

**cPanel or Hostinger:** run `npm run build`, then upload everything inside `out` to `public_html`, including the hidden `.htaccess` file. That file sends old bookshop addresses to the new pages and tells Google that the injected casino and pharmacy pages are gone.

**Vercel:** import the project. No settings are needed. `vercel.json` holds the redirects.

**Before you replace the old site:** take a full backup of its files and database. Accounts, orders and royalty records live in that WordPress database. Do not place the new site beside the hacked WordPress files. Clear `public_html` first, once the backup is safe, and change every password.

## Work on it

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # writes the finished site to /out

## Where things are

| To change | Edit |
|---|---|
| Phone, email, WhatsApp, outside links | `lib/site.ts` |
| Services text | `data/services.ts` |
| Questions and answers | `data/faqs.ts` |
| Books | `data/books.json` and `public/images/books` |
| Colours, type, spacing | top of `app/globals.css` |
| Terms and royalty policy | `data/terms.json`, `data/royalty.json` |

## Penstribe Automate switch

`penstribeautomate.com` could not be reached when this site was built on 26 December 2026. Until it returns, Start Your Project opens the form at `/start/`, which hands the author's brief to WhatsApp or email. When the domain works, set `automate.live` to `true` in `lib/site.ts` and build again. Every start, login and pricing button then goes to Automate.

## Social links

The old site showed Facebook, X and Instagram icons with no addresses behind them. Add the addresses in `lib/site.ts` and they appear in the footer.

## Images

Book covers and the logo are the originals from the existing site. The author, editor, printer and scenery photographs were generated for this design. They show no real person and must not be captioned as Penstribe clients.

## Test results, 26 December 2026

* Lighthouse, mobile homepage: performance 96, accessibility 100, best practices 100, SEO 100. Desktop homepage: 100 in all four. Measured on a local copy, so live scores depend on the host.
* 17 pages at ten widths from 320 to 2560 pixels: no sideways scrolling, missing images or console errors.
* Internal links and images: none broken.
* Checked: mobile menu, services menu, book preview, carousel, FAQ, pricing selection, project form and validation, portfolio search and filter, reduced motion, and the page with scripts turned off.

`python3 scripts/check.py` repeats the link, interaction and accessibility checks against `/out` served on port 4100.
