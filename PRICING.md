# Maintaining the Pricing Page

This file explains how to update `pricing.astro` without needing to know Astro.
It is **not built into the site** — it's just documentation, kept next to the
page it describes.

The page is 4 collapsible sections (collapsed by default, one open at a
time), followed by FAQs and a final call-to-action:

1. **Project-Based Engagements** — "What Determines Pricing" (4 factors) →
   "Our Process" (Discovery Call → Assessment → Scoped Proposal →
   Implementation) → Project Tiers (Group Policy Optimization / Hybrid
   Configuration / Intune Security Hardening / Cloud Management)
2. **Individual Packages** — a la carte, grouped by category, one price per
   item
3. **Monthly Retainer Packages**
4. **Ad-Hoc / Hourly-Rate Engagements** — 3-step flow → Hourly rate
5. Pricing FAQs
6. Final call-to-action

## How the collapsible sections work

Each of the 4 numbered sections above is wrapped in a native HTML
`<details name="pricing-section">...</details>` element:

```html
<details name="pricing-section" class="group">
  <summary class={summaryClasses}>
    <p ...>Pricing</p>                      <!-- tagline -->
    <div class={summaryHeaderClasses}>
      <h2 ...>Project-Based Engagements</h2> <!-- title -->
      <Icon name="tabler:chevron-down" ... />
    </div>
    <p ...>Scoped projects with a defined timeline...</p> <!-- description -->
  </summary>

  <div class="pb-12 md:pb-16">
    <!-- everything that shows when expanded -->
  </div>
</details>
```

- Because all 4 `<details>` share `name="pricing-section"`, opening one
  automatically closes whichever other one was open. This is a browser
  feature, not JavaScript — no code to maintain.
- **To edit a section's collapsed text:** edit the three lines inside
  `<summary>` — the tagline `<p>`, the `<h2>` title, and the description `<p>`.
- **To add a 5th collapsible section:** copy an entire `<details
  name="pricing-section" class="group">...</details>` block and edit its
  `<summary>` and body content. It will automatically join the accordion
  group (auto-closing the others) because of the shared `name`.
- **To make a section open by default:** add the `open` attribute to its
  `<details>` tag, e.g. `<details name="pricing-section" class="group" open>`.

## Editing a price tier (Project Tiers, Retainers, Hourly)

These all use the same `<Prices prices={[...]} />` component. Each tier is one
object in the array:

```js
{
  title: 'Group Policy Optimization', // card heading
  subtitle: 'Standardization, optimization, and cleanup of Group Policy.', // one-line description
  price: '8,000',                    // no "$" — it's added automatically
  period: 'starting at',             // text under the price, e.g. "starting at", "per month", "one-time"
  items: [
    { description: 'Login time optimization' }, // one bullet per line item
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
- **Watch your commas:** every `{ description: '...' }` in an `items` array
  needs a comma after it *except* possibly the last one. A missing comma or
  an unclosed quote will fail the whole build (see "If the build breaks"
  below) — this is the most common mistake when hand-editing tiers.

## Editing "Individual Packages" (the a la carte grid)

This section is grouped by category. At the top of `pricing.astro`, find:

```js
const individualPackages = [
  {
    category: 'Group Policy Optimization', // category heading + icon shown above its cards
    icon: 'tabler:settings',
    items: [
      { name: 'Login Time Optimization', price: '2,500' }, // one card per item
      { name: 'Deduplication of Policies', price: '2,500' },
      ...
    ],
  },
  {
    category: 'Hybrid Configuration',
    icon: 'tabler:transfer',
    items: [ ... ],
  },
  ...
];
```

- **To change a package's price:** edit its `price` value (no `$` — that's
  added automatically). Every package can have its own price.
- **To remove a package:** delete its `{ name: ..., price: ... }` line.
- **To rename a package:** edit its `name` value.
- **To add a package:** add a new `{ name: '...', price: '...' }` line to the
  relevant category's `items` array.
- **To add/remove/rename a whole category:** add, delete, or edit an entire
  `{ category: '...', icon: '...', items: [...] }` block. Categories display
  in the order they appear in the array.
- **To change a category's icon:** change the `icon: 'tabler:...'` value.
  Browse available icons at https://tabler.io/icons — use the kebab-case
  name shown there prefixed with `tabler:`.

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
- **To change a step's icon:** change the `name="tabler:..."` value (same
  icon browser as above).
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

## If the build breaks

If `npm run dev` stops showing your changes, or `npm run build` errors out,
it almost always means a typo broke the JavaScript inside the frontmatter
(the `---` fenced block at the top of the file, or any `{[ ... ]}` prop).
Common culprits:
- a missing comma between `{ ... }` entries in an array
- a string missing its closing quote

The error message from `npm run build` will point at a line number — check
that line and the ones just before it for a stray missing comma or quote.

## After making changes

Changes only go live once they're committed and pushed to `main` — GitHub
Actions (`.github/workflows/deploy.yml`) builds the site and deploys it to
GitHub Pages automatically on every push to `main`.
