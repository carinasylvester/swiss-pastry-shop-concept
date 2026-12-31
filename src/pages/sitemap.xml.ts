import { indexable, publicURL } from "../content";
export function GET() {
  const entry = indexable ? `<url><loc>${publicURL}</loc></url>` : "";
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entry}</urlset>`,
  );
}
