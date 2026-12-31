import sharp from "sharp";
import { mkdir, readdir, stat, copyFile } from "node:fs/promises";
const out = "public/media/";
await mkdir(out, { recursive: true });
const newer = async (target, source) =>
  (await stat(target).catch(() => ({ mtimeMs: 0 }))).mtimeMs >
  Math.max(
    (await stat(source)).mtimeMs,
    (await stat("scripts/media.mjs")).mtimeMs,
  );

for (const family of ["dm-sans", "fraunces"]) {
  const root = "node_modules/@fontsource-variable/" + family + "/";
  await copyFile(root + "LICENSE", out + family + "-license.txt");
  for (const style of family === "fraunces"
    ? ["normal", "italic"]
    : ["normal"]) {
    await copyFile(
      root +
        "files/" +
        family +
        "-latin-" +
        (family === "fraunces" ? "full" : "wght") +
        "-" +
        style +
        ".woff2",
      out + family + "-" + style + ".woff2",
    );
  }
}
// Prepare one-channel artwork for CSS ink masks. Discard the paper and retain antialiased edges.
for (const key of ["wordmark", "panorama", "shop"]) {
  const src = "originals/" + key + ".png",
    file = out + key + ".webp";
  if (await newer(file, src)) continue;
  const {
    data,
    info: { width, height },
  } = await sharp(src)
    .removeAlpha()
    .extractChannel("green")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const a = Buffer.from(
    data.map((x) => Math.min(255, Math.max(0, (245 - x) * 1.13))),
  );
  const layer = sharp({
    create: { width, height, channels: 3, background: "#ac2025" },
  }).joinChannel(a, { raw: { width, height, channels: 1 } });
  const png = await layer.png().toBuffer();
  await sharp(png)
    .trim({ threshold: 22 })
    .webp({ quality: 85, alphaQuality: 95 })
    .toFile(file);
}
const photos = (await readdir("originals")).filter(
  (f) =>
    /\.png$/.test(f) &&
    !/^(wordmark|shop|panorama|close|process|dark|base|second|cap|shavings|filling)\./.test(
      f,
    ),
);
for (const file of photos) {
  const key = file.slice(0, -4),
    src = "originals/" + file;
  for (const w of key === "hero" ? [640, 960, 1280, 1536] : [480, 800, 1120]) {
    const name = out + key + "-" + w;
    if (
      (await newer(name + ".avif", src)) &&
      (await newer(name + ".webp", src))
    )
      continue;
    const photo = sharp(src).resize({ width: w, withoutEnlargement: true });
    await Promise.all([
      photo
        .clone()
        .avif({ quality: key === "hero" ? 71 : 60, effort: 4 })
        .toFile(name + ".avif"),
      photo
        .clone()
        .webp({ quality: key === "hero" ? 88 : 84 })
        .toFile(name + ".webp"),
    ]);
  }
}
const social = out + "social.jpg";
if (
  !(await newer(social, "originals/hero.png")) ||
  !(await newer(social, "originals/wordmark.png"))
) {
  const mark = await sharp(out + "wordmark.webp")
    .resize(395)
    .png()
    .toBuffer();
  // Mirror the soft photographic edge of the homepage on the share card.
  const fade =
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="852" height="568">
    <defs><radialGradient id="edge"><stop offset="76%" stop-color="white"/>
    <stop offset="100%" stop-color="white" stop-opacity="0"/></radialGradient></defs>
    <rect width="852" height="568" fill="url(#edge)"/></svg>`);
  const plate = await sharp("originals/hero.png")
    .resize(852, 568)
    .ensureAlpha()
    .composite([{ input: fade, blend: "dest-in" }])
    .png()
    .toBuffer();
  const art = await sharp(out + "panorama.webp")
    .resize(1200, 130, { fit: "fill" })
    .png()
    .toBuffer();
  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: "#fcf7ed" },
  })
    .composite([
      { input: plate, left: 337, top: 4 },
      { input: mark, top: 222, left: 56 },
      { input: art, top: 500, left: 0 },
    ])
    .jpeg({ quality: 91 })
    .toFile(social);
}
