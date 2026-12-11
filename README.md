# HTML + CSS Website Starter

A responsive multi-page starter project with separate page files, shared CSS, and a tiny JavaScript file for the mobile navigation.

## Folder structure

```text
html-css-starter/
├── index.html
├── pages/
│   ├── about.html
│   ├── services.html
│   ├── projects.html
│   ├── contact.html
│   └── privacy.html
├── assets/
│   ├── css/style.css
│   └── js/main.js
├── .htaccess
└── README.md
```

## Clean URLs (no `.html` in the browser)

Navigation links are already written as `/about`, `/services`, `/projects`, `/contact`, and `/privacy`.

- **Apache hosting (for example, cPanel):** upload the project to your site's document root and keep `.htaccess` enabled. Make sure Apache's `mod_rewrite` is enabled and `AllowOverride` permits rewrite rules.
- **Local development:** use an Apache-based local server (such as XAMPP) to test `.htaccess`. VS Code Live Server and opening `index.html` directly do not process `.htaccess`, so clean routes may return 404 there.
- **Other hosts:** configure equivalent rewrites in your hosting platform's routing configuration.

## Getting started

1. Replace `Aiywah` with Aiywah name.
2. Edit content in `index.html` and the files inside `pages/`.
3. Customize colors, spacing, typography, and components in `assets/css/style.css`.
4. Put images in `assets/images/` (create this folder when needed).
5. Update contact details and connect the demo contact form to a backend or form service before using it live.

## Adding a new page

1. Create `pages/team.html`.
2. Add a navigation link to `/team`.
3. On Apache, the included rewrite rules will serve it as `/team` without showing `.html`.

The contact form is front-end only and does not send messages until you connect a form handler.


## Separate section files

The `sections/` folder contains editable HTML snippets grouped by page:

- `sections/home/` — hero, intro, services preview, CTA
- `sections/about/` — page hero, story
- `sections/services/` — page hero, service cards
- `sections/projects/` — page hero, project grid
- `sections/contact/` — page hero, contact details/form
- `sections/privacy/` — page hero, policy content

**Important:** Plain HTML does not automatically include other HTML files. These are organized source snippets for editing/reuse; to load them dynamically into the final pages, use a build tool/server-side includes, or copy each snippet into its matching page. The existing `pages/*.html` files remain complete, working standalone pages.


## Separate CSS for each section

Every section now has its own stylesheet under `assets/css/sections/`. For example:

```text
assets/css/
├── base.css
├── style.css
└── sections/
    ├── home/
    │   ├── hero.css
    │   ├── intro.css
    │   ├── services-preview.css
    │   └── cta.css
    ├── about/
    │   ├── page-hero.css
    │   └── story.css
    ├── services/
    │   ├── page-hero.css
    │   └── service-cards.css
    ├── projects/
    │   ├── page-hero.css
    │   └── project-grid.css
    ├── contact/
    │   ├── page-hero.css
    │   └── contact-details.css
    └── privacy/
        ├── page-hero.css
        └── policy-content.css
```

Each page HTML links to `base.css` plus only its own section CSS files. Keep shared typography, colors, header, footer, and reusable components in `base.css`; keep section-specific styles in that section's CSS file.
