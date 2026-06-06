# CraftNode — Agent Architecture Guide

## Project Type

Plain static site (no framework, no build step). Netlify serves the files directly from the repository root. The `publish` directory in `netlify.toml` is set to `"."`.

## Directory Layout

```
/
├── index.html              # Landing page
├── pricing.html            # Pricing page
├── login.html              # Login portal
├── dashboard.html          # Server management dashboard
├── pterodactyl-client.js   # Reference Pterodactyl API wrapper
├── netlify.toml            # Netlify config (publish dir, security headers)
├── README.md
└── AGENTS.md
```

## Page Relationships

```
index.html  →  pricing.html  →  login.html  →  dashboard.html
               (Order Now)      (Log In form)
```

Navigation links in `index.html` reference the other pages by filename. There is no client-side router.

## Design System

All pages share the same design language defined with CSS custom properties:

| Token | Value | Usage |
|---|---|---|
| `--bg-color` / `--bg-main` | `#0f0f1a` | Page background |
| `--card-bg` | `#161626` / `#141424` | Card surfaces |
| `--primary` / `--accent` | `#4CAF50` / `#00ff88` | Brand green (landing vs dashboard) |
| `--text-muted` | `#a0a0b8` | Secondary text |

The landing pages use `#4CAF50` green; the dashboard uses a brighter `#00ff88` — this is intentional and matches the provided design.

## Coding Conventions

- Styles are inlined per page in `<style>` blocks — there is no shared stylesheet.
- JavaScript is inlined at the bottom of each page in `<script>` blocks.
- No external dependencies or CDN imports.

## Non-Obvious Decisions

- **`pterodactyl-client.js` is not imported by any page** — it is a standalone reference file showing how a real integration with the Pterodactyl game panel API would be structured. It must be moved to a Netlify Function before use in production (the API key must never be client-side).
- The `netlify.toml` redirect rule is scoped to `Role = ["admin"]` to avoid redirecting normal page-not-found requests back to `index.html`, since this is a multi-page site where each page is a real file.
- The login form uses `method="GET" action="dashboard.html"` — a demo-only shortcut that requires no backend.

## Extending This Project

To add real authentication, use the `netlify-identity` skill and replace the login form handler.

To add real server management, proxy Pterodactyl API calls through a Netlify Function using `pterodactyl-client.js` as a starting point, and use the `netlify-functions` skill.
