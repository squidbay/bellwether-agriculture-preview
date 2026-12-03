# Assets

| File | What it is | Source |
|---|---|---|
| `assets/img/bellwether-logo.png` | Bellwether primary logo, full colour, transparent background (600x363) | Customer Drive, `RGB.Bellwether.PrimaryLogo.FullColor.png` |
| `assets/img/bellwether-logo-cream.png` | Same logo recoloured flat cream `#FFF8EB`, alpha kept, for the dark footer | Made from `RGB.Bellwether.PrimaryLogo.White.png` with `tools/recolor-logo.py` |
| `assets/img/maximum-farming-logo.png` | Maximum Farming logo, transparent background (1228x208) | Customer Drive, `MaximumFarmingLogo.ai` (PDF-compatible), rendered with macOS `sips` |
| `assets/fonts/barlow-latin-{400,500,600,700}-normal.woff2` | Barlow (Latin), headline font, SIL Open Font License 1.1 (`OFL-Barlow.txt`) | `@fontsource/barlow` 5.1.0 files via jsDelivr |

Rules kept: no logo sits on a white box (the Maximum Farming mark sits on a white or cream panel, as its guidance requires); the footer uses the cream Bellwether logo; the gold lives only inside the logo; the Maximum Farming mark is never recoloured.
Body text is Arial, the web font the dealer names.

| `assets/img/og/<page>.png` | Link-preview (Open Graph / Twitter) cards, 1200x630 PNG, one per page (`home.png` for the home page and 404) | Made from the Bellwether logo and Barlow above: cream background, red accent rule, page title, Spruce band with the dealer line. Tagged in every page's head by `tools/build.mjs` |
| assets/img/maximum-farming-logo-cream.png | Derived from maximum-farming-logo.png by tools/mf-cream-variant.py (text cream, red mark kept); footer only. |
| assets/img/icon-ram.png, icon-32.png, icon-192.png, apple-touch-icon.png | Browser icon: the gold ram cut from bellwether-logo.png by tools/make-favicon.py (sizes via sips); apple-touch on cream. |
