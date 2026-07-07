# Maintaining the Solutions Pages

This file explains how to update pricing/solutions content **without touching
any code**. It is not built into the site — it's just documentation, kept at
the repo root.

## Where the content lives

All of it is plain Markdown files with YAML frontmatter, in
`src/data/solutions/`:

```
src/data/solutions/
  projects.md       → /solutions/projects
  a-la-carte.md     → /solutions/a-la-carte
  retainer.md       → /solutions/retainer
  hourly.md         → /solutions/hourly
```

The filename (minus `.md`) becomes the page's URL. The landing page at
`/solutions` automatically shows one card per file — icon + title only —
in the order set by each file's `order` field. No code changes needed to
add, remove, or reorder a landing card.

Each subpage (`/solutions/<file>`) shows: page title + description, then a
grid of cards (one per tier or category), then a single shared "Get
started" button at the bottom of the page.

## Card content

Each individual card on a subpage shows **only**: title, an optional
one-line subtitle, and a bullet list. There is no icon, no price, and no
button on the card itself — those were deliberately removed to match a
simple, square-ish card layout. (The `price`/`period`/`cta` fields below
still exist in the data for future use, but nothing currently displays
them — the page always shows a single "Get started" button under the
whole grid instead.)

## Two content shapes

Every file needs `title`, `icon` (used only on the `/solutions` landing
card), `order`, and (optionally) a one-line `description`. Below that, a
file has **either** `tiers` **or** `categories` — whichever matches how
that page prices things.

### `tiers` — flat cards (used by Projects, Retainer, Hourly)

```yaml
---
title: Projects
icon: tabler:briefcase
order: 1
description: Scoped, fixed-price engagements.
tiers:
  - title: Group Policy Optimization
    subtitle: Standardization, optimization, and cleanup of Group Policy.
    price: '8,000'
    period: starting at
    items:
      - Login time optimization
      - Deduplication of policies
    cta: Get started
    # ribbon: Most Popular   ← optional, shows a corner ribbon
---
```

- **To add a tier:** add a new `- title: ...` block under `tiers`.
- **To remove a tier:** delete its `- title: ...` block.
- **To edit the subtitle shown on the card:** edit `subtitle`.
- **To add/remove a bullet:** add/remove a line under `items`.
- `price`, `period`, and `cta` are kept in the data but not currently
  displayed on the card.

### `categories` — grouped items (used by A La Carte)

```yaml
---
title: A La Carte
icon: tabler:list-details
order: 2
categories:
  - name: Group Policy Optimization
    items:
      - name: Login Time Optimization
        price: '4,000'
      - name: Policy Deduplication
        price: '2,500'
---
```

- Each category becomes its own card, titled with `name`, listing each
  `item.name` as a bullet (the `price` on each item is kept in the data
  but not currently displayed).
- **To add/remove a package:** add/remove an `- name: ... / price: ...`
  line under a category's `items`.
- **To add/remove/rename a whole category:** add, delete, or edit an
  entire `- name: ... / items: [...]` block.

## Icons

The only icon actually shown on the site is the one at the top level of
each file (`icon:` right under `title:`) — it's used for that file's card
on the `/solutions` landing page. Takes a Tabler icon name prefixed with
`tabler:`; browse available icons at https://tabler.io/icons.

## YAML formatting notes

YAML is indentation-based, not comma-based — there's no missing-comma or
unclosed-quote failure mode like the old JavaScript-array version had. The
two things that do matter:

- **Indentation must be consistent** (use spaces, not tabs; each nested
  level is 2 spaces further right than its parent).
- **Wrap values in quotes** if they contain a comma or colon (e.g.
  `price: '8,000'`) — quoting all string values, as the examples above do,
  is the safest habit.

If something doesn't build, the error from `npm run build` will name the
file and give a YAML parse error with a line number — much more specific
than the old JavaScript syntax errors were.

## Adding a brand-new solution page

1. Create a new file in `src/data/solutions/`, e.g. `emergency-support.md`.
2. Give it `title`, `icon`, `order`, and either `tiers` or `categories`
   (copy the shape from an existing file).
3. That's it — a new card appears on `/solutions` automatically, linking to
   `/solutions/emergency-support`.

## After making changes

Changes only go live once they're committed and pushed to `main` — GitHub
Actions (`.github/workflows/deploy.yml`) builds the site and deploys it to
GitHub Pages automatically on every push to `main`.

## If you ever need to change the page templates themselves

The actual page code (not the content) lives in:

- `src/pages/solutions/index.astro` — the landing page (icon + title cards)
- `src/pages/solutions/[slug].astro` — the template shared by all subpages
- `src/components/widgets/Pricing.astro` — the card grid + shared CTA
  button used by every subpage
- `src/content.config.ts` — the schema that validates every `.md` file's
  frontmatter (this is what catches typos like a missing `price` field at
  build time, before the site ever deploys)

You shouldn't need to touch these for routine content updates — they only
need changes if the *shape* of the pages themselves changes.
