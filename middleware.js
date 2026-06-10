// alexsavage-links — geo-aware Amazon redirect (Vercel Edge Middleware).
// /<slug> -> the visitor's local Amazon store, with per-store affiliate tags
// via env vars (TAG_US, TAG_UK, TAG_DE, ... or TAG_DEFAULT).

const BOOKS = {
  "ua1":  "B0GHJ59SCV",
  "ua2":  "B0GHYNL3JF",
  "ua3":  "B0GPZVZ7CG",
  "ua4":  "B0GZCJ6JC5",
  "wa1":  "B0GQW7LN3Q",
  "wa2":  "B0GTQYLMQW",
  "chir": "B0H1GFCXG9",
  "undercover-archmage":   "B0GHJ59SCV",
  "undercover-archmage-2": "B0GHYNL3JF",
  "undercover-archmage-3": "B0GPZVZ7CG",
  "undercover-archmage-4": "B0GZCJ6JC5",
  "warmage-1":             "B0GQW7LN3Q",
  "warmage-2":             "B0GTQYLMQW",
  "chirurgeon":            "B0H1GFCXG9",
};

const STORES = {
  US: ["www.amazon.com",    "TAG_US"], GB: ["www.amazon.co.uk",  "TAG_UK"],
  UK: ["www.amazon.co.uk",  "TAG_UK"], IE: ["www.amazon.co.uk",  "TAG_UK"],
  DE: ["www.amazon.de",     "TAG_DE"], AT: ["www.amazon.de",     "TAG_DE"],
  CH: ["www.amazon.de",     "TAG_DE"], FR: ["www.amazon.fr",     "TAG_FR"],
  BE: ["www.amazon.fr",     "TAG_FR"], ES: ["www.amazon.es",     "TAG_ES"],
  IT: ["www.amazon.it",     "TAG_IT"], CA: ["www.amazon.ca",     "TAG_CA"],
  AU: ["www.amazon.com.au", "TAG_AU"], NZ: ["www.amazon.com.au", "TAG_AU"],
  JP: ["www.amazon.co.jp",  "TAG_JP"], IN: ["www.amazon.in",     "TAG_IN"],
  BR: ["www.amazon.com.br", "TAG_BR"], MX: ["www.amazon.com.mx", "TAG_MX"],
  NL: ["www.amazon.nl",     "TAG_NL"], SE: ["www.amazon.se",     "TAG_SE"],
  PL: ["www.amazon.pl",     "TAG_PL"],
};

export const config = { matcher: "/((?!favicon).*)" };

export default function middleware(req) {
  const url = new URL(req.url);
  const slug = url.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!slug) return; // serve index.html

  if (slug === "author") {
    return Response.redirect("https://www.amazon.com/author/alexsavage", 307);
  }

  const asin = BOOKS[slug];
  if (!asin) {
    return Response.redirect("https://alexsavageauthor.com/reading-order.html", 307);
  }

  const country = (req.headers.get("x-vercel-ip-country") || "US").toUpperCase();
  const [host, tagEnv] = STORES[country] || STORES.US;
  const tag = process.env[tagEnv] || process.env.TAG_DEFAULT || "";
  return Response.redirect(`https://${host}/dp/${asin}` + (tag ? `?tag=${tag}` : ""), 307);
}
