import { indexable, publicURL } from "../content";
export function GET() {
  return new Response(
    indexable
      ? "User-agent: *\nAllow: /\nSitemap: " + publicURL + "sitemap.xml\n"
      : "User-agent: *\nDisallow: /\n",
  );
}
