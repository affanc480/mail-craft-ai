# MailCraft AI — Frontend

Next.js (App Router) implementation of the MailCraft AI UI, built from the
Google Stitch design export (`DESIGN.md` + screen mockups).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's built

- **`/` — Draft Input** (fully implemented): paste-a-draft screen with the
  editor, clear/paste controls, Analyze button, and the three feature cards.
  This matches the Stitch `draft_input_email_humanizer_2` screen.
- **`/analysis`, `/suggestions`, `/compare`, `/history`, `/settings`,
  `/privacy`, `/terms`, `/contact`** — placeholder pages so every nav link,
  footer link, and button has a real destination and nothing 404s. These are
  built out next, page by page, following the same component patterns as the
  home page.

## Project structure

```
app/
  layout.js          Root layout: fonts, SEO metadata, Navbar/Footer wrap
  globals.css         Design tokens (colors, radii, spacing, shadows) as CSS variables
  page.js              Draft Input screen
  page.module.css
  analysis/, suggestions/, compare/, history/, settings/,
  privacy/, terms/, contact/    Placeholder routes
components/
  Navbar.jsx / .module.css
  Footer.jsx / .module.css
  Button.jsx / .module.css      Reusable button (primary/secondary/ghost, href or onClick)
  FeatureCard.jsx / .module.css
  DraftEditor.jsx / .module.css Textarea + clear/paste controls (client component)
  PlaceholderPage.jsx / .module.css
```

## Design system

All colors, type scale, spacing, radius, and shadow values come straight from
the Stitch `DESIGN.md` export and live as CSS custom properties in
`app/globals.css` — update the values there and the whole app follows.

- Primary (navy): `#1F3A5F` / `#032448`
- Accent (gold): `#FDC34D` container / `#7B5800` text
- Font: Inter (body/headings), JetBrains Mono (code/variable tags)

## Next steps

Send over the next screen (Analysis Results, Suggestions, or Before/After)
and it'll be built out the same way — matched to its Stitch mockup, wired
into the existing components, and connected into the routing.
