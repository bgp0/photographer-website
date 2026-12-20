# Elena Voss — Photographer Portfolio Website

A portfolio website for a wedding, portrait and travel photographer with a filterable gallery, keyboard-friendly lightbox and pricing packages — built with HTML, CSS and vanilla JavaScript, no stock photos.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/photographer-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![Elena Voss homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/photographer-website/**

## Overview

Elena Voss is a fictional wedding, portrait and travel photographer. A photographer's site lives or dies by its gallery, so this one is gallery-first: six works rendered as original inline-SVG artwork (deliberately no external stock photos, keeping the page self-contained and fast), filterable by category, and viewable in a lightbox with previous/next navigation that respects the active filter. An about section and three pricing packages (Essential, Signature, Destination) lead into a validated enquiry form.

## Features

- **Filterable portfolio** — six works across Weddings, Portraits and Travel; filter buttons show/hide cards instantly with an active state
- **Lightbox viewer** — click any work to open it large, step through with on-screen arrows or keyboard (`←` / `→`), close with `Esc`, the close button or a backdrop click; navigation cycles only through works visible under the current filter, and body scroll is locked while open
- **Editorial hero** — CSS/SVG sunset scene with a client testimonial card
- **About section** — photographer bio with illustrated portrait
- **Pricing packages** — Essential, Signature (highlighted) and Destination tiers; "Choose" buttons jump to the enquiry form
- **Contact form** — name, email, shoot type and message with client-side validation and a demo confirmation
- **Fully responsive** — layouts adapt at 900px and 640px breakpoints with a mobile navigation menu
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Data-driven gallery** — works are defined in a JavaScript `works` array (title, category, artwork) and rendered into cards; filtering toggles an `is-hidden` class, and `visibleWorks()` recomputes the lightbox sequence from the DOM so arrows never land on a filtered-out piece
- **Accessible dialog** — the lightbox uses `role="dialog"`, labelled controls and full keyboard support
- **All artwork is inline SVG/CSS** — sunset scenes, portraits and gallery pieces are vector shapes, so there are zero image requests and the page works offline
- **Soft editorial palette** — warm cream background, plum ink and terracotta accent tokens

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
photographer-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Gallery filtering, lightbox, mobile nav, contact form
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/photographer-website.git
cd photographer-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Filter the portfolio by Weddings, Portraits or Travel.
2. Click a piece to open the lightbox; use arrow keys or on-screen arrows to browse, `Esc` to close.
3. Compare the three packages and send an enquiry via the contact form.

## Roadmap

- [ ] Real photo galleries with lazy loading and EXIF captions
- [ ] Client proofing galleries with favourites and downloads
- [ ] Online booking with deposit payment
- [ ] Blog / recent-weddings stories section

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

Elena Voss is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
