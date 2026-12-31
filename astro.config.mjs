import { defineConfig } from "astro/config";
const address = process.env.SITE_URL;
const base =
  process.env.BASE_PATH || (address ? new URL(address).pathname : "/");
if (process.env.INDEX_SITE === "true" && !address)
  throw new Error("Set SITE_URL before enabling search");
export default defineConfig({
  output: "static",
  base,
  site: address,
  trailingSlash: "always",
  build: { inlineStylesheets: "auto" },
});
