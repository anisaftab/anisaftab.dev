# Self-hosted fonts

These fonts are loaded with `next/font/local` in `src/app/layout.tsx`, so builds never request fonts from Google. (`next/font/google` failed intermittently in CI when Google returned font URLs that Turbopack could not parse.)

| Font | Weights | Files | License |
|---|---|---|---|
| Playfair Display | 400, 500 | `playfair-display-latin-*-normal.woff2` | SIL OFL 1.1, `OFL-playfair-display.txt` |
| Inter | 400, 500 | `inter-latin-*-normal.woff2` | SIL OFL 1.1, `OFL-inter.txt` |
| JetBrains Mono | 400 | `jetbrains-mono-latin-400-normal.woff2` | SIL OFL 1.1, `OFL-jetbrains-mono.txt` |

The files are the latin subset from the Fontsource packages (`@fontsource/playfair-display@6.0.2`, `@fontsource/inter@6.0.3`, `@fontsource/jetbrains-mono@6.0.3`), downloaded from `https://cdn.jsdelivr.net/npm/@fontsource/<name>@<version>/files/<name>-latin-<weight>-normal.woff2`.

## Adding a weight or another subset

Download the matching file with the URL pattern above (for example `latin-ext`), add it to this folder, and list it in the `src` array in `layout.tsx`.

## CSS variables

`layout.tsx` sets `--font-playfair`, `--font-inter` and `--font-jetbrains-mono` on `<html>`. `src/app/globals.css` maps the Tailwind tokens `--font-serif`, `--font-sans` and `--font-mono` to them.
