# CraftNode - Premium Minecraft Hosting Site

A static multi-page website for a fictional Minecraft server hosting service called CraftNode. The site features a dark-themed design with green accents and includes a marketing landing page, pricing plans, a login portal, and a server management dashboard.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Marketing landing page with hero section and feature cards |
| `pricing.html` | Three-tier pricing page with monthly/annual billing toggle |
| `login.html` | Login portal with an animated floating-cubes canvas background |
| `dashboard.html` | Server management dashboard with resource meters and power controls |

## Key Technologies

- **Pure HTML/CSS/JavaScript** — no build step or framework required
- **Netlify** — static hosting with security headers configured in `netlify.toml`
- `pterodactyl-client.js` — reference API wrapper for integrating with a [Pterodactyl](https://pterodactyl.io/) game server panel backend

## Running Locally

Since this is a plain static site, you can serve it with any static file server:

```bash
# Using the Netlify CLI (recommended — emulates platform features)
netlify dev

# Or any simple HTTP server
npx serve .
python3 -m http.server 8080
```

Then open `http://localhost:8888` (or the port shown) and navigate to `index.html`.

## Notes

- `pterodactyl-client.js` is a reference/example file. In a real deployment the API key must **never** be exposed client-side — all Pterodactyl Application API calls must go through a secure server-side proxy (e.g. a Netlify Function).
- The login form currently redirects directly to `dashboard.html` for demo purposes and does not perform real authentication.
