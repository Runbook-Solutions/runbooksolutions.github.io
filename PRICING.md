# Maintaining the Pricing Page

This file explains how to update `pricing.astro` without needing to know Astro.
It is **not built into the site** — it's just documentation, kept next to the
page it describes.

The page, top to bottom:

1. Hero intro
2. "What Determines Pricing" (4 factors)
3. "Our Process" (Discovery Call → Assessment → Scoped Proposal → Implementation)
4. Project Tiers (Essentials / Growth / Enterprise)
5. Individual Packages (a la carte, $2,500 starting at)
6. Monthly Retainer Packages
7. Ad-Hoc / Hourly-Rate Engagements
8. FAQs
9. Final call-to-action

## Editing a price tier (Project Tiers, Retainers, Hourly)

These all use the same `<Prices prices={[...]} />` component. Each tier is one
object in the array:

```js
{
  title: 'Essentials',              // card heading
  subtitle: 'Group Policy modernization', // one-line description under the heading
  price: '8,000',                   // no "$" — it's added automatically
  period: 'starting at',            // text under the price, e.g. "starting at", "per month", "one-time"
  items: [
    { description: 'GPO documentation & cleanup' },  // one bullet per line item
  ],
  callToAction: {
    text: 'Get started',            // button label
    href: '/contact',               // button link
  },
  hasRibbon: true,                  // optional — shows a corner ribbon (e.g. "Most Popular")
  ribbonTitle: 'Most Popular',
}
```

- **To add a tier/card:** copy one of the `{ ... }` blocks in the relevant
  `<Prices prices={[...]}>` array and edit the fields.
- **To remove a tier/card:** delete its `{ ... }` block from the array
  (including the trailing comma of the block before it, if it becomes the
  last one).
- **To reorder tiers:** move the `{ ... }` blocks around within the array —
  order in the array is left-to-right (or top-to-bottom on mobile) display
  order.
- **To change a bullet point:** edit the `description` text inside `items`.
- **Free items:** set `price: 'Free'` (exact word, any case) and the "$" sign
  is automatically hidden — see `src/components/widgets/Pricing.astro`.

## Editing "Individual Packages" (the a la carte grid)

This section is *not* the `<Prices>` component — it's a plain list of names.
At the top of `pricing.astro`, find:

```js
const individualPackages = [
  'GPO Documentation & Cleanup',
  'Login Time Optimization',
  ...
];
```

- **To add one:** add a new string to the array.
- **To remove one:** delete its string from the array.
- **To rename one:** edit the string directly.
- **To change the flat price ($2,500 starting at):** that text is hardcoded
  in the markup, not the array. Search this file for `$2,500` — it appears
  once in the `individualPackages.map(...)` block. Change it there.
  (If packages should ever have different prices, `individualPackages` would
  need to become an array of `{ name, price }` objects instead of strings —
  ask for this to be restructured rather than hacking it in.)

## Editing "Our Process" / the Ad-Hoc flow (the arrow-connected cards)

These two sections (the 4-step "How a Conversation Becomes a Project" flow,
and the 3-step Ad-Hoc flow) are hand-written cards, not a reusable component,
because each step's arrow needs to sit between two specific cards.

Each step looks like this:

```html
<div class={stepCardClasses}>
  <span class={stepIconWrapClasses}>
    <Icon name="tabler:phone" class="w-6 h-6" />
  </span>
  <h3 class="font-semibold mb-1">Discovery Call</h3>
  <p class="text-sm text-muted dark:text-slate-400">A free, no-commitment conversation about your goals.</p>
</div>
```

followed by an arrow block:

```html
<div class="flex items-center justify-center flex-none">
  <Icon name="tabler:chevron-right" class="hidden md:block w-6 h-6 text-primary" />
  <Icon name="tabler:chevron-down" class="md:hidden w-6 h-6 text-primary" />
</div>
```

- **To edit a step's text:** change the `<h3>` (title) or `<p>` (description).
- **To change a step's icon:** change the `name="tabler:..."` value. Browse
  available icons at https://tabler.io/icons — use the kebab-case name shown
  there prefixed with `tabler:`.
- **To add a step:** copy one card block + one arrow block, and paste them
  in sequence (card, arrow, card, arrow, card...). Make sure the **last**
  step in the row has no trailing arrow after it.
- **To remove a step:** delete its card block *and* one adjacent arrow block
  (so you don't end up with two arrows in a row or a dangling arrow at the
  end).

## Editing the FAQs

`<FAQs items={[...]} />` near the bottom — each entry is:

```js
{
  title: 'How is project pricing determined?',
  description: '...',
}
```

Add, remove, or edit entries the same way as price tiers above.

## After making changes

Changes only go live once they're committed and pushed to `main` — GitHub
Actions (`.github/workflows/deploy.yml`) builds the site and deploys it to
GitHub Pages automatically on every push to `main`.
