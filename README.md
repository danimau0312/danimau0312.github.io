# Mauricio Medina — Profile Page

Personal profile site: a one-page résumé with my experience, education, skills and projects as a Senior Quality Engineer.

**Live site:** https://mauriciomedina.dev (also served at https://danimau0312.github.io)

## Sections

- **About:** who I am and how I approach quality.
- **Experience:** companies and roles, with logos.
- **Education:** degrees, studies and certificates, with institution logos.
- **Skills:** testing, automation and AI evaluation tools.
- **Projects:** selected work.
- **Connect:** LinkedIn and contact links.

## Features

- **Responsive layout:** adapts to phones (breakpoint at 760px), with a collapsible menu on small screens.
- **Dark mode:** follows the system setting by default. A toggle switches themes and remembers the choice in `localStorage`.
- **Reduced motion:** animations are turned off when the system asks for reduced motion.
- **No build step:** plain HTML, CSS and JavaScript.

## Tech

- HTML5, CSS3 and vanilla JavaScript, all in `index.html`.
- Google Fonts: Fraunces, IBM Plex Sans and IBM Plex Mono.
- Hosted on GitHub Pages, with a custom domain and HTTPS.

## Project structure

```
.
├── index.html      # The whole page: markup, styles and scripts
├── assets/
│   └── logos/      # Company and institution logos
├── CNAME           # Custom domain for GitHub Pages (mauriciomedina.dev)
└── README.md
```

## Run locally

No install needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

GitHub Pages publishes the `main` branch from the repository root. Every push to `main` updates the live site.

The custom domain is set in the `CNAME` file, and the DNS at the registrar points to GitHub Pages:

- `A` records for the root domain: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` record: `www` → `danimau0312.github.io`

HTTPS is enforced, and the domain is verified in GitHub so that only this account can publish it.
