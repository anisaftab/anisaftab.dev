# anisaftab.dev

Personal portfolio site for Anisaftab Saiyed, live at [anisaftab.dev](https://anisaftab.dev).

Built with Next.js 16 (static export), React 19, TypeScript and Tailwind CSS v4.

## Development

```bash
npm install
npm run dev     # http://localhost:3002
npm run lint
npm run build   # static export to ./out
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the static export and publishes it to GitHub Pages. The custom domain is set in `CNAME`.

## Project notes

- `docs/style-guide.md` is the design and color system reference.
- `public/resume.pdf` is the file behind the "Download PDF" button on the resume page.

## Color palette

Defined in `src/app/globals.css`. Contrast ratios and usage rules are in `docs/style-guide.md`.

| Role | Hex | Notes |
|---|---|---|
| Background (Ice) | `#F7FBFC` | Page background |
| Surface | `#D6E6F2` | Cards and code blocks |
| Border | `#B9D7EA` | Decorative borders and dividers |
| Secondary (Steel Blue) | `#769FCD` | Fills and decoration only. Not for text (2.65:1 on the background) |
| Text / Primary (Deep Navy) | `#2A3F5A` | Body text and headings |
| Muted text | `#4F6580` | Secondary text |
| Accent | `#3F6CA3` | Links and accent text |
| Accent hover | `#2F5A8F` | Hover state. Also used for links on the surface color |

Text and links meet WCAG AA (4.5:1).
