// A local presentation copy of a root build. Keep production responsive sources in dist.
import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync("dist" + path);
const data = (path) =>
  "data:" +
  {
    webp: "image/webp",
    woff2: "font/woff2",
    svg: "image/svg+xml",
    jpg: "image/jpeg",
  }[path.split(".").pop()] +
  ";base64," +
  read(path).toString("base64");
const html = read("/index.html").toString();
if (!html.includes('href="/favicon.svg"'))
  throw new Error("Run npm run build without a base path first");
const standalone = html
  .replace(/<link [^>]*rel="preload"[^>]*>/g, "")
  .replace(
    /<link [^>]*href="(\/_astro\/[^"]+\.css)"[^>]*>/g,
    (_, path) => "<style>" + read(path) + "</style>",
  )
  .replace(/<source [^>]+>/g, "")
  .replace(/ srcset="[^"]+"/g, "")
  .replace(
    /src="\/media\/(\w+)-\d+\.webp"/g,
    (_, key) =>
      'src="/media/' + key + "-" + (key === "hero" ? 1536 : 1120) + '.webp"',
  )
  .replace(
    /\/(?:media\/[\w.-]+\.(?:webp|woff2|jpg)|(?:paper|favicon)\.svg)/g,
    data,
  );
const licenses = ["fraunces", "dm-sans"]
  .map((f) => read("/media/" + f + "-license.txt").toString())
  .join("\n");
writeFileSync(
  process.argv[2] || "presentation.html",
  standalone + "\n<!--\n" + licenses + "\n-->",
);
