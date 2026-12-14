# Daepa website deployment and development

## Quick deployment

Upload the **contents** of this directory to the document root of the website (for example `public_html/`, `www/` or the domain's configured web root). Keep the `assets/` and `docs/` directories in place. The default entry point is `index.html`; it loads reusable local styles, scripts, fonts and SVG assets. `index-standalone.html` is an optional self-contained alternative for preview/offline use. No build step, package manager, backend runtime or third-party CDN is required.

`index.shtml` is a static-compatible alternate entry point with the same markup. It contains no Server Side Includes and does not require SSI to be enabled.

## Directory map

```text
.
├── index.html                 # Default, asset-linked website
├── index.shtml                # Same linked-assets page for hosts preferring .shtml
├── index-standalone.html      # Optional one-file copy with CSS, JS, SVG and WOFF2 embedded
├── README.md                  # Concise GitHub front page
├── DEVELOPMENT.md             # This file
├── about-vision-mission.txt   # Editorial master text
├── .htaccess                  # Optional Apache compression/cache hints
├── assets/
│   ├── daepa-brand.css        # Shared brand tokens and SVG styling; keep beside SVGs
│   ├── daepa-site.css         # Reusable responsive layout and component classes
│   ├── daepa-site.js          # Theme switching; no dependencies
│   ├── daepa-brand.json       # Machine-readable brand tokens and specifications
│   ├── daepa-*.svg            # Theme-aware logos, emblem and footer lockups
│   ├── daepa-identity-preview.svg / .png
│   └── fonts/                 # WOFF2 web fonts, source TTFs and OFL licence
└── docs/
    ├── daepa-brand-guidelines.html
    ├── daepa-brand-guidelines.pdf
    ├── daepa-brand-guidelines.odt
    └── daepa-identity-preview.png
```

## CSS architecture

Styles are separated into two stylesheets:

- `assets/daepa-brand.css` is the identity layer. It defines brand color variables, font faces, typographic assignments and the selectors used by the SVG masters. Keep this stylesheet in the same directory as the SVG files because each master references it as `daepa-brand.css`.
- `assets/daepa-site.css` is the website layer. It defines theme tokens, base styles, responsive layout primitives and reusable components.

The site classes use the `d-` prefix to reduce collisions with future page-specific CSS or third-party components. Available primitives include `.d-container`, `.d-stack`, `.d-cluster`, `.d-grid`, `.d-divider` and `.d-visually-hidden`. Components include `.d-button`, `.d-site-header`, `.d-hero`, `.d-content-grid`, `.d-content-section`, `.d-principle-list`, `.d-public-note` and `.d-site-footer`. Responsive behavior is defined in the same stylesheet.

Load the stylesheets in this order:

```html
<link rel="stylesheet" href="assets/daepa-brand.css">
<link rel="stylesheet" href="assets/daepa-site.css">
```

## Theme behavior

The root `data-theme` attribute accepts `light` or `dark`. Brand artwork switches through `data-theme-light` and `data-theme-dark` attributes. `assets/daepa-site.js` reads the saved preference, falls back to the operating-system preference and updates the theme-aware SVGs and browser theme color. The script is deferred and has no external dependencies.

For future theme-aware images, use this pattern:

```html
<img src="assets/example-light.svg"
     data-theme-light="assets/example-light.svg"
     data-theme-dark="assets/example-dark.svg"
     alt="Description">
```

## Fonts and licensing

The site serves Lato in WOFF2 format for efficient web delivery. Original, unmodified TTF files are included under `assets/fonts/source/`. The full SIL Open Font License 1.1 is included as `assets/fonts/OFL.txt`. The logo wordforms are vector outlines; web fonts are used for page typography.

## Performance and compatibility

- All CSS, JavaScript, SVG and font files are local; no remote font or framework dependency is used.
- WOFF2 font files are used by browsers, with TTF sources available as fallbacks and for downstream tooling.
- The home page preloads the regular and bold WOFF2 fonts used in the initial viewport.
- Image dimensions are declared to reduce layout shift. The footer lockup is lazy-loaded.
- CSS includes reduced-motion handling and responsive breakpoints.
- `index.html` uses relative paths and can be deployed at the domain root or a subdirectory.

## Apache shared-hosting hints

The included `.htaccess` is optional. It sets the directory index and enables compression/caching only when the relevant Apache modules are available. On Nginx or managed hosting, use the host's equivalent static compression and cache settings instead.

## Updating the site

1. Edit the semantic content in `index.html` and keep `index.shtml` in sync if it is used.
2. Add reusable components to `assets/daepa-site.css`; keep the `d-` class prefix.
3. Keep brand colors, fonts and SVG rules in `assets/daepa-brand.css` and `assets/daepa-brand.json`.
4. Keep every logo SVG in the same directory as `daepa-brand.css` unless you also update its XML stylesheet reference.
5. Re-run the local validation steps before deployment.
