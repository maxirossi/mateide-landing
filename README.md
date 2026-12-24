# MateIDE — landing

Static one-page site for https://mateide.com. Astro + Tailwind, English at `/`, Spanish at `/es/`.

## Commands

Requires Node 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # TypeScript and Astro checks
npm run build     # static output in dist/
npm run preview
```

## Current state: pre-launch

No public repository, license or binaries are configured, so the site does not claim to be open source, shows no download or GitHub buttons and does not declare `SoftwareApplication` structured data.

## Configuration (`src/config/`)

| File | What it holds |
| --- | --- |
| `site.ts` | name, domain, version, MateLabs URL, Analytics ID |
| `links.ts` | GitHub, docs, issues, releases, contributing, license, social. Empty = hidden |
| `downloads.ts` | binary URL per platform. Empty = platform hidden |
| `screenshots.ts` | screenshot list and locale fallback |

**GitHub:** set `links.github` (and `issues`, `releases`...). "Open source" wording appears only when `github`, `license` and `licenseName` are all set, after checking the repository's `LICENSE`.

**Downloads:** add URLs in `downloads.ts`. The hero button becomes "Download MateIDE" and the structured data is emitted.

If the domain changes, also update `astro.config.mjs` and `public/robots.txt`.

**Analytics:** copy `.env.example` to `.env` and set `PUBLIC_GA_MEASUREMENT_ID`, then build. GA4 loads only after the visitor accepts. Events: `click_download`, `click_github`, `click_documentation`, `click_release`, `click_contribute`, `change_language`, `view_screenshot`.

## Internationalisation

All copy is in `src/i18n/en.ts` and `es.ts`, typed by `types.ts`, so a missing key fails `npm run check`. Both pages render the same `Landing.astro`.

## Screenshots

`src/assets/screenshots/en/<id>.webp`; put a file with the same name in `es/` to override it for Spanish. Current captures are 2880×1756, from the real app running on a demo project with an isolated `HOME`. The app's interface is in Spanish, and the English caption says so (`hero.caption`).

Before adding a capture, check that it shows no customer data, private repositories, tokens, emails, internal addresses or personal data.

## Logos

- `src/assets/logos/isotype.png`: header and footer (copied from MateIDE `resources/icon.png`). The wordmark is text, in `components/ui/Wordmark.astro`.
- `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og.png`: derived from the same icon. A vector logo and a horizontal lockup are still pending.

## Deploying to mateide.com (Nginx)

Build, then copy `dist/` to the server (for example `/var/www/mateide`).

```nginx
server {
    listen 443 ssl;
    http2 on;
    server_name mateide.com;
    ssl_certificate     /etc/letsencrypt/live/mateide.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/mateide.com/privkey.pem;

    root /var/www/mateide;
    index index.html;
    error_page 404 /404.html;
    gzip on;
    gzip_types text/css application/javascript image/svg+xml application/xml;

    location /_astro/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
    location / {
        try_files $uri $uri/ =404;
    }
}

server {
    listen 80;
    server_name mateide.com www.mateide.com;
    return 301 https://mateide.com$request_uri;
}
```

Redirecting `https://www.mateide.com` needs a third block with a certificate that covers `www`.

## Pending

- Public repository URL, license and documentation.
- Release binaries.
- Final vector logo.
- Spanish/English captures once the app has an English interface.
