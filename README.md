# Eternity Of Light: Christian gifts marketplace

A fast, static website (plain HTML, CSS and JavaScript, no build step) listing best-selling
Christian products with Amazon affiliate links (tag `thecryptore02-20`).

## Files
- `index.html`: page layout and text
- `styles.css`: colors and design
- `products.js`: **the product list.** Edit this to add, remove or change products
- `app.js`: builds the categories, cards, search and filters from `products.js`

## Adding a product
Open `products.js`, copy an existing line and change:
- `asin`: the 10-character code in the Amazon URL (`amazon.com/dp/XXXXXXXXXX`)
- `cat`: jewelry, gifts, home, books, devotionals, crafts, kids or apparel
- `for`: her, him, kids or all
- `name` and `blurb`
- add `featured: true` to show it under "Most-loved right now"

Your affiliate tag is added to every link automatically.

## Hosting on Cloudflare Pages
1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Pick this repository
3. Framework preset: **None**. Build command: *(leave empty)*. Build output directory: `/`
4. **Save and Deploy**. Every push to GitHub then updates the live site automatically.

## Amazon rules followed
- Affiliate disclosure at the top and in the footer
- No Amazon product photos, prices or reviews are copied (those require Amazon's Product Advertising API)
- Links use `rel="sponsored nofollow"`
