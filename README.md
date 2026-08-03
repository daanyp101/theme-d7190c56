# ثيم العمر

The Starter Theme for the **Matajer** platform. It is a ready-made storefront template you build your entire store design on: home page, product page, collections, cart, checkout, customer account, and every other page.

The theme is built on the **Shopify Online Store 2.0** architecture (JSON templates + Sections + Schema settings) and is rendered through the **Liquid** engine. Development happens on a **GitHub** repository, and the platform syncs the theme on every `push` and renders a live preview instantly.

> The goal of this theme is to be a clean, readable starting point: every part of the page is a small, self-contained, reusable section, and every editable value is controlled from the visual **Customizer** without touching the code.

---

## Getting started

Install the dependencies, then run the local dev server:

```bash
npm install
npm run dev
```

`npm run dev` runs `matajer theme dev`, which serves the theme locally with live reload. When you are ready to publish your changes to the platform, push the theme:

```bash
npm run push
```

`npm run push` runs `matajer theme push`. The available `package.json` scripts are:

| Script | Command | Purpose |
|---|---|---|
| `npm run dev` | `matajer theme dev` | Run the theme locally with live reload |
| `npm run push` | `matajer theme push` | Push the theme to the platform |
| `npm run login` | `matajer login` | Authenticate the Matajer CLI |

The theme requires **Node.js 18+** and uses the `@matajer/cli` dev dependency.

You can also work through the Git workflow: edit the files, run `git push`, and the platform syncs the theme automatically. Then open the theme page in the merchant dashboard to see the live preview.

---

## Directory structure

```
theme-starter/
├── theme.json                  ← Theme manifest (name, slug, version, author)
├── package.json                ← npm scripts + the @matajer/cli dev dependency
├── layout/
│   └── theme.liquid            ← Base HTML shell shared by every page + the global CSS
├── config/
│   └── settings_schema.json    ← Global theme settings (colors, corner radius) shown in the Customizer
├── templates/                  ← One JSON template per store page (defines the section order)
│   ├── index.json              ← Home page
│   ├── product.json            ← Product page
│   ├── collection.json         ← Collection page
│   ├── cart.json               ← Cart page
│   ├── checkout.json           ← Checkout page
│   ├── search.json             ← Search results page
│   ├── page.json               ← Static content page
│   ├── contact.json            ← Contact page
│   ├── login.json              ← Login
│   ├── register.json           ← Register
│   ├── account.json            ← Customer account
│   ├── order.json              ← Order details
│   └── 404.json                ← Not found page
├── sections/                   ← Sections (29 sections) — each file = a Liquid block + a {% schema %} block
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero.liquid
│   └── ... (the remaining sections)
├── locales/                    ← Translation files
│   ├── ar.json                 ← Arabic strings
│   └── en.json                 ← English strings
└── assets/                     ← Static files (images, JS, CSS) — currently the core styles are inline in the layout
    ├── theme.css
    └── theme.js
```

---

## How rendering works

Rendering flows through three ordered layers:

1. **The Layout (`layout/theme.liquid`)** — the shared outer shell repeated on every page: the `<html dir="rtl">` element, the `<head>`, the global CSS, and the page body. The point where the actual page content is injected is the `{{ content_for_layout }}` tag.

2. **The Template (`templates/<page>.json`)** — each page has a JSON template that defines **which sections** appear and **in what order**. Example home page:

```json
{
  "sections": [
    { "id": "announcement", "type": "announcement-bar" },
    { "id": "header",       "type": "header" },
    { "id": "hero",         "type": "hero" },
    { "id": "products",     "type": "product-grid" },
    { "id": "footer",       "type": "footer" }
  ]
}
```

3. **The Sections (`sections/*.liquid`)** — the engine takes each entry from the `sections` array in order, finds the section file matching its `type` (so `"type": "hero"` → `sections/hero.liquid`), renders it, and concatenates the output. That combined output is what gets placed where `{{ content_for_layout }}` sits in the layout.

In short:

```
theme.liquid  (the shell)
   └── {{ content_for_layout }}
          └── template.json  (ordered list of sections)
                 ├── section A.liquid
                 ├── section B.liquid
                 └── section C.liquid
```

> Note: the `id` value in the template is a unique identifier for that instance of the section within the page, and `type` is the section file name (without `.liquid`). You can repeat the same `type` with different `id`s if you want the same section to appear more than once.

---

## Templates

Each file in `templates/` maps to a single store page:

| Template file | The page it renders |
|---|---|
| `index.json` | Store home page |
| `product.json` | Single product details page |
| `collection.json` | Collection page (product listing) |
| `cart.json` | Shopping cart |
| `checkout.json` | Checkout and payment page |
| `search.json` | Search results |
| `page.json` | Static content page (e.g. "About us") |
| `contact.json` | Contact page |
| `login.json` | Login |
| `register.json` | Create a new account |
| `account.json` | Customer account dashboard |
| `order.json` | Confirmed order details |
| `404.json` | "Not found" error page |

---

## Sections

A section is the page's building block: a Liquid file containing HTML + a `{% schema %}` block. The theme ships **29 sections**.

> **Why they're all in one folder:** the render engine resolves a section by exact path — `"type": "hero"` → `sections/hero.liquid` — and only indexes files directly under `sections/` (nested folders are ignored, same as Shopify). So every section file lives flat in `sections/`. The groups below are just a map to navigate them by purpose; on disk they stay flat.

### Global / layout — appear across every page
| Section | Purpose (one line) |
|---|---|
| `header` | Store header: logo, navigation menu, search and cart icons |
| `footer` | Store footer: links and copyright |
| `announcement-bar` | Thin top announcement bar (offers/free shipping) |
| `features-bar` | Feature strip (fast shipping, secure payment, warranty…) |
| `newsletter` | Newsletter subscription form |

### Home page
| Section | Purpose (one line) |
|---|---|
| `hero` | Main welcome banner with a heading and a call-to-action button |
| `categories-grid` | Grid of store categories |
| `product-grid` | Product grid with a heading and a "view all" link |
| `image-banner` | Promotional banner with an image/background and text |
| `featured-product` | Prominent display of a single featured product |
| `testimonials` | Customer reviews and ratings |
| `brands` | Brand / partner logos |
| `rich-text` | Free-form text block (e.g. the store's story) |
| `faq` | Frequently asked questions (collapsible question/answer) |

### Product
| Section | Purpose (one line) |
|---|---|
| `product-details` | Product page details: image, price, options, buttons |
| `related-products` | Products related to the current product |

### Collection
| Section | Purpose (one line) |
|---|---|
| `collection-header` | Collection page header: breadcrumb, title, and product count |
| `collection-products` | Collection product grid with sorting |

### Cart & checkout
| Section | Purpose (one line) |
|---|---|
| `cart-items` | Cart line-items table and order summary |
| `checkout-form` | Checkout form: delivery details, shipping, payment method, summary |

### Account & auth
| Section | Purpose (one line) |
|---|---|
| `login-form` | Login form |
| `register-form` | Create-account form |
| `account-profile` | Customer profile and saved addresses |
| `account-orders` | Table of the customer's past orders |
| `order-details` | Confirmed order details: status, products, delivery, payment |

### Content & system
| Section | Purpose (one line) |
|---|---|
| `page-content` | Static page content |
| `contact-form` | "Contact us" form |
| `search-results` | Search field and results display |
| `not-found` | 404 error page content |

### The `{% schema %}` block and section settings

Every section declares its editable settings in a JSON block between `{% schema %}` and `{% endschema %}` at the end of the file. The general shape:

```liquid
{% schema %}
{
  "name": "Product Grid",
  "settings": [
    { "id": "heading", "type": "text",   "label": "Heading",       "default": "Our featured products" },
    { "id": "count",   "type": "number", "label": "Product count", "default": 8 }
  ]
}
{% endschema %}
```

- `name` — the section name as shown to the merchant in the Customizer.
- `settings[]` — the list of editable fields; each field has an `id`, a `type`, a `label`, and a `default`.

The values the merchant enters are read inside Liquid via `section.settings.<id>`. Example from `product-grid`:

```liquid
<h2 class="section__title">{{ section.settings.heading }}</h2>
{% for product in products limit: section.settings.count %}
  ...
{% endfor %}
```

---

## Global settings (settings_schema)

The `config/settings_schema.json` file defines settings that affect the **entire theme** (not a single section), and they appear in the visual Customizer. The current settings:

```json
{
  "settings": [
    { "id": "brand_color",  "type": "color",  "label": "Primary color", "default": "#0EA5E9" },
    { "id": "accent_color", "type": "color",  "label": "Accent color",   "default": "#F59E0B" },
    { "id": "text_color",   "type": "color",  "label": "Text color",     "default": "#0f172a" },
    { "id": "bg_color",     "type": "color",  "label": "Background color","default": "#ffffff" },
    { "id": "radius",       "type": "number", "label": "Corner radius",  "default": 12 }
  ]
}
```

These values are read anywhere via `theme.settings.<id>`. In this theme they are turned into CSS variables in `layout/theme.liquid`:

```liquid
:root {
  --brand:  {{ theme.settings.brand_color  | default: "#0EA5E9" }};
  --accent: {{ theme.settings.accent_color | default: "#F59E0B" }};
  --text:   {{ theme.settings.text_color   | default: "#0f172a" }};
  --bg:     {{ theme.settings.bg_color     | default: "#ffffff" }};
  --radius: {{ theme.settings.radius       | default: 12 }}px;
}
```

This way any color or radius change from the Customizer is reflected across all sections instantly without editing code, because every section uses these CSS variables (`var(--brand)`, `var(--radius)`…).

---

## Variable reference

The tables below are based on the variables **actually used** in the section files. Use only these names; do not invent variables that do not exist.

### `shop` — store data (available everywhere)

| Variable | Description |
|---|---|
| `shop.name` | Store name |
| `shop.currency` | Currency code/symbol (shown next to prices) |

### `theme.settings.*` — global settings

Reads any setting defined in `config/settings_schema.json`: `theme.settings.brand_color`, `theme.settings.accent_color`, `theme.settings.text_color`, `theme.settings.bg_color`, `theme.settings.radius`.

### `section.settings.*` — current section settings

Reads any setting defined in the section's own `{% schema %}` block, by its `id`. Example: `section.settings.heading`, `section.settings.count`, `section.settings.button_url`.

### `page_title` — page title

Used in the `<title>` tag in the layout with a fallback value:
`{{ page_title | default: shop.name }}`.

### `product` — the product

Available on the product page (single object) and inside product loops (`for product in products`).

| Variable | Description |
|---|---|
| `product.title` | Product name |
| `product.price` | Current price |
| `product.compare_price` | Pre-discount price (when present, a "Sale" badge is shown) |
| `product.url` | Product page URL |
| `product.emoji` | Emoji/placeholder standing in for the product image |
| `product.color` | Background color of the thumbnail |
| `product.description` | Product description |
| `product.options` | List of available options (size/color…) — iterated with a loop |
| `product.in_stock` | Whether the product is in stock (boolean condition) |

### `products` — product list

Available in `product-grid` and `featured-product`. Example:
`{% for product in products limit: section.settings.count %}`,
and `{% assign product = products | first %}` to show the first product.

### `collection` — the collection

Available on collection pages.

| Variable | Description |
|---|---|
| `collection.title` | Collection name |
| `collection.emoji` | Collection icon |
| `collection.count` | Number of products in the collection |
| `collection.products` | Collection product list — iterated with a loop |

### `cart` — the cart

Available in `header`, `cart-items`, and `checkout-form`.

| Variable | Description |
|---|---|
| `cart.count` | Number of items in the cart (shows the counter badge in the header) |
| `cart.items` | Cart items — iterated with a loop |
| `cart.subtotal` | Subtotal |
| `cart.shipping` | Shipping cost |
| `cart.total` | Final total |

Cart item (`item` inside `cart.items`): `item.emoji`, `item.title`, `item.price`, `item.qty`, `item.line_total`.

### `customer` — the customer

Available on account and checkout pages.

| Variable | Description |
|---|---|
| `customer.name` | Customer name |
| `customer.email` | Email address |
| `customer.phone` | Phone number |
| `customer.since` | Join date |
| `customer.orders` | Customer orders — iterated with a loop |
| `customer.addresses` | Saved addresses — iterated with a loop |

Address item (`address`): `address.id`, `address.label`, `address.line`, `address.city`, `address.default`.

Order item in the list (`order` inside `customer.orders`): `order.number`, `order.date`, `order.status_label`, `order.status_bg`, `order.status_fg`, `order.total`.

### `order` — order details

Available on the order page (`order-details`).

| Variable | Description |
|---|---|
| `order.number` | Order number |
| `order.date` | Order date |
| `order.timeline` | Order status steps — iterated with a loop (`step.label`, `step.done`) |
| `order.items` | Order products — iterated with a loop (`item.emoji`, `item.title`, `item.qty`, `item.line_total`) |
| `order.subtotal` | Subtotal |
| `order.shipping` | Shipping cost |
| `order.total` | Total |
| `order.address` | Delivery address (`address.name`, `address.line`, `address.city`, `address.phone`) |
| `order.payment_method` | Payment method |
| `order.tracking_url` | Shipment tracking URL (when present) |

### `search` — search

Available in `search-results`.

| Variable | Description |
|---|---|
| `search.query` | Current search text |
| `search.results` | Search results (products) — iterated with a loop, and its size is `search.results \| size` |

### `shipping_methods` and `payment_methods`

Lists available in `checkout-form`, iterated with a loop:

- Shipping method (`method`): `method.code`, `method.name`, `method.price`, `method.eta`.
- Payment method (`method`): `method.code`, `method.name`, `method.icon`.

### `forloop` — the standard loop object

Inside any `{% for %}` the `forloop` object is available; the one used in the theme is `forloop.first` (to target the first item — e.g. `checked` for the default choice).

---

## Setting field types

The `type`s used in this theme inside `{% schema %}` blocks and `settings_schema.json`:

| Type | Meaning |
|---|---|
| `text` | Single-line text field (headings, button labels, labels) |
| `textarea` | Multi-line text field (paragraphs, lists, long answers) |
| `url` | A link (a button destination or a menu link) |
| `number` | A numeric value (product count, corner radius) |
| `color` | A color picker (stored as a hex value like `#0EA5E9`) |

> Note: these are the types actually present in the theme today. If the platform engine supports additional types (such as `checkbox` or `select`), you can use them the same way inside `settings[]`, but stick to the types the engine recognizes.

---

## Development workflow

The theme is developed on GitHub and syncs with the platform automatically:

1. **Clone the repository.**

```bash
git clone <repo-url>
cd theme-starter
```

2. **Edit the files** — add/modify a section in `sections/`, reorder sections in `templates/*.json`, or change the global settings in `config/settings_schema.json`.

3. **Push the changes.**

```bash
git add .
git commit -m "Edit the hero section"
git push
```

4. **The platform syncs the theme** automatically on every `push` to the connected repository.

5. **Open the theme page in the merchant dashboard**, and click **"Sync now"** if you want to pull the latest version immediately without waiting.

6. **View the live preview** — the platform renders the theme with your latest changes, and you can open the visual Customizer to tune the colors and each section's settings.

7. **Submit the theme for review** when it is ready — once approved it is published and becomes available to merchants on the Theme Store shelves.

---

## Tips

- **Keep sections small and reusable.** Each section should do one thing clearly; this eases maintenance and lets the merchant freely reorder them in the templates.
- **Any editable value must be a setting.** Don't hardcode text or links inside the HTML — put them in `{% schema %}` and read them with `section.settings.<id>` so the merchant can change them without code.
- **Use the global CSS variables** (`var(--brand)`, `var(--accent)`, `var(--radius)`…) instead of hardcoded colors and values, so the global theme settings apply to your section automatically.
- **The core styles are inline in the layout** (`layout/theme.liquid`) so the live preview works without external assets. If you add section-specific CSS, try to rely on the ready-made classes (`.btn`, `.card`, `.grid`, `.section`, `.price`, `.badge`…) before writing new styles.
- **Set sensible `default` values** for every setting so the section looks good even before the merchant edits anything.
- **Do not invent Liquid variables.** Use only the objects documented above (`shop`, `product`, `cart`, `collection`, `customer`, `order`, `search`, `theme.settings`, `section.settings`).
