# Deploying Tree Jewels

The site is a Next.js App Router project. It is deployed on Vercel and currently uses the default `*.vercel.app` address only.
No custom domain is configured in the code, in middleware or in Vercel.

## 1. Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import the `treejewellery` GitHub repository.
2. Framework preset: **Next.js**. Build command, output and install settings can stay on their defaults.
3. Deploy. The project is live on its `*.vercel.app` address, and every push to `main` deploys again automatically.

## 2. Environment variables (optional)

Add these under **Project → Settings → Environment Variables**, then redeploy:

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_AMAZON_STORE_ID` | Your Amazon Associates store ID (for example `yourtag-20`). It is added as `tag=` to full `amazon.com` product links that do not already carry one. SiteStripe short links (`amzn.to`, `link.amazon`) already include your tag and are left untouched. |
| `NEXT_PUBLIC_SITE_URL` | The public address used for canonical URLs, the sitemap and social previews. Leave it unset while you use the `*.vercel.app` address; set it to `https://www.treejewellery.com` after the domain is attached. |

## 3. Add Amazon SiteStripe links

The starter products in `src/data/products.ts` have no Amazon link yet, so each shows an **"Amazon link coming soon"** placeholder instead of a button.

1. Sign in to Amazon Associates yourself and open the product page on amazon.com.
2. In the SiteStripe bar at the top, choose **Get Link → Text → Short link** and copy it.
3. In `src/data/products.ts`, find the product and replace the commented line with:

   ```ts
   amazonUrl: "https://amzn.to/xxxxxxx",
   ```

4. Optionally add an image, for example a file you place in `public/images/products`:

   ```ts
   image: { src: "/images/products/tree-of-life.jpg", alt: "Sterling silver tree of life pendant" },
   ```

5. Commit. Vercel redeploys within a minute or two.

Only `amazon.com`, `amzn.to` and `link.amazon` links are accepted; the build stops with a clear message if a link is pasted from another site.
Update the editorial note, styling notes and price tier to match the product you chose. Do not copy Amazon's prices, ratings or "best seller" claims onto the site.

The "Check all tree jewellery on Amazon" button uses `amazonShopAll` in `src/lib/site.ts`. Replace that link there to point it somewhere else.

## 4. Attach TreeJewellery.com later

1. In Vercel, open **Project → Settings → Domains** and add `treejewellery.com` and `www.treejewellery.com`.
2. At your domain registrar, add the DNS records Vercel shows (usually an `A` record for the apex and a `CNAME` to `cname.vercel-dns.com` for `www`).
3. Choose which one is primary; Vercel redirects the other.
4. Set `NEXT_PUBLIC_SITE_URL` to the primary address and redeploy.

## Local development

```bash
npm install
npm run dev
```
