# Swiss Pastry Shop · Unofficial website concept

**This independent portfolio project is not affiliated with, commissioned by, or endorsed by Swiss Pastry Shop.** The bakery does not operate this website.

[View the concept on GitHub Pages](https://carinasylvester.github.io/swiss-pastry-shop-concept/) · [Visit the bakery’s Facebook page](https://www.facebook.com/swisspastryshop/)

A responsive, illustrated website concept for a family bakery on West Vickery Boulevard in Fort Worth, Texas. A Swiss paper-cut landscape links an Alpine cattle procession to a Texas cattle drive. An interactive cross-section explores the bakery’s signature almond meringue cake.

The food images and storefront illustration are AI-generated interpretations. The product list is illustrative. Phone and directions links point to the real business. Please confirm current offerings and hours with the bakery.

Built with Astro, TypeScript and CSS. The site includes responsive AVIF and WebP images, locally hosted fonts, reduced motion support and a pastry gallery that works with touch or a keyboard.

## Develop

Use Node 22.12 or later in the 22.x line. Run these commands in the project directory.

```sh
npm ci
npm run dev
```

The first run prepares images and fonts. Astro prints the local URL. To validate changes, build the site and view the production output, run the following.

```sh
npm run check
npm run build
npm run preview
```

The build is fully static. Recreate the single-file presentation after a root build with `node scripts/standalone.mjs ../Swiss-Pastry-Shop.html`. The single-file copy intentionally embeds larger WebP images. Only deploy **dist/**.

## Change the bakery information

Edit **src/content.ts**. Phone links, displayed number, directions, opening times, footer and Bakery schema derive from that file. Use international phone notation, full weekday names in calendar order and 24-hour Fort Worth local times. Keep the product list nonempty. A plain-text `announcement` appears above the masthead, or leave it `null`. Each holiday entry takes an ISO local date and either `hours: null` for a closure or an object with `opens` and `closes`. The visit section and structured data show these exceptions. Remove expired notices and rebuild.

Edit the narrative in **src/pages/index.astro** and the ingredient descriptions in **src/components/Forest.astro**. The case supports keyboard, click, tap and horizontal swipe. Without scripts it becomes a series of photographs and captions. Motion follows the device’s reduced-motion preference.

## Replace the artwork

Keep licensed, high-resolution originals in **originals/**. Replace the matching PNG basename, update its alt text and rebuild. For a new pastry add a portrait PNG with a simple lowercase name and use that basename without the extension as its product image key. The script generates AVIF and WebP sizes in **public/media/**. It skips the unused concept studies. When renaming or retiring a product, remove its old generated files from this ignored cache. Keep a centered subject with cropping room above and below. Preserve the hero’s 3:2 composition and pale surround, the square macro and the 4:5 pastry portraits. Retune the three pin coordinates in **src/site.css** if the macro changes. The hero also supplies the social card. Recheck the standalone presentation and social crop after replacements.

## GitHub Pages

The [deployment workflow](.github/workflows/pages.yml) builds the site on pushes to main and supports manual runs. It uses the Pages URL for asset paths and social metadata. The public preview includes a non-endorsement notice, omits official business markup and requests no search indexing. Anyone with the link can view it.

For a local project-path test, run `BASE_PATH=/swiss-pastry-shop-concept/ npm run build` and `BASE_PATH=/swiss-pastry-shop-concept/ npm run preview`. The hosted site needs no server, database, tracking scripts or external fonts.

For artwork credits, font licenses and references, see the [asset inventory](ASSETS.md).
