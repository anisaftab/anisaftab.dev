# Developer Portfolio — Style Guide

> "Calm, thoughtful, and precise — like well-written code."

---

## Design Philosophy

- Prioritize reading over visuals
- Every element must justify its existence
- No decoration without meaning
- Design should feel inevitable, not creative-for-the-sake-of-it

---

## Section Anchors (Global Rule)

Every `<section>` on every page must have an `id` attribute matching its heading in kebab-case. This enables deep-linking via fragment URLs (e.g. `anisaftab.dev/#technologies`, `anisaftab.dev/resume#experience`).

- Use lowercase kebab-case: `id="recent-work"`, `id="technologies"`
- Wrap each logical section in a `<section id="...">` tag
- This applies to all current and future pages

---

## Typography System

### Primary (Headlines) — Editorial Serif

| Property        | Value                          |
|-----------------|--------------------------------|
| Font            | Playfair Display (free), Tiempos / Canela (premium) |
| Weight          | 400–500                        |
| Line-height     | 1.1–1.2 (tight)               |
| Letter-spacing  | -0.01em (slightly negative)    |
| Usage           | Hero text, section titles, key statements |

### Secondary (Body + UI) — Neutral Sans-Serif

| Property        | Value                          |
|-----------------|--------------------------------|
| Font            | Inter (free), Söhne (premium), system-ui fallback |
| Weight          | 400 / 500 only                 |
| Line-height     | 1.5–1.7                        |
| Usage           | Paragraphs, buttons, metadata, labels |

### Monospace (Technical Layer)

| Property        | Value                          |
|-----------------|--------------------------------|
| Font            | JetBrains Mono / Fira Code     |
| Usage           | Tech stack tags, inline code, structured data |

### Typography Rules

- No more than 2 font families (+ monospace for code)
- No bold-heavy UI
- No random size jumps
- Use size + spacing for hierarchy, not color

---

## Color System

> Warm + restrained. 90% neutral, 10% accent.

### Base Palette

| Role       | Name           | Hex       | Usage                        |
|------------|----------------|-----------|------------------------------|
| Primary    | Dark Moss      | `#525333` | Text, headings, strong elements |
| Secondary  | Persian Orange | `#CF8852` | Links, highlights, hover states |
| Background | Platinum       | `#E8E7E3` | Page background              |

### Derived Tokens

| Token              | Hex       | Usage                |
|--------------------|-----------|----------------------|
| `--surface`        | `#F0EFEC` | Card/section backgrounds |
| `--border`         | `#D4D3CF` | Subtle borders       |
| `--text-secondary` | `#7A7B5E` | Muted text           |
| `--accent-hover`   | `#B87443` | Hover state for accent |

Accent (Persian Orange) is used for: links, subtle highlights, hover states.

### Color Rules

- No gradients
- No bright/neon colors
- No multiple accents
- Dark mode: invert base palette, keep accent

---

## Layout & Spacing

### Grid

| Property       | Value                              |
|----------------|------------------------------------|
| Content width  | 680px–760px (reading-focused)      |
| Wide sections  | ~1000px max (projects, grids)      |
| Alignment      | Left-aligned, centered container   |

### Spacing Scale

| Token     | Value      | Usage                  |
|-----------|------------|------------------------|
| `--xs`    | 8px        | Micro spacing          |
| `--sm`    | 16px       | Tight element gaps     |
| `--md`    | 24px       | Default element gap    |
| `--lg`    | 40px       | Section inner spacing  |
| `--xl`    | 80px       | Section gap            |
| `--2xl`   | 120px      | Major section gap      |

> More whitespace than you're comfortable with.

---

## Components

### Text Blocks
- No borders, no backgrounds — just spacing

### Links
- Subtle underline (always or on hover)
- Slight color shift to accent on hover
- Transition: 150ms ease-out

### Buttons (if needed)
- Almost invisible — text + subtle underline OR very light border
- Should NOT look like SaaS buttons

### Project Cards
- Light border (`--border`) OR subtle background (`--surface`)
- Slight padding
- Clear sections: Title, Description, Tech stack (monospace)

### Navigation
- Minimal, top-aligned
- No hamburger unless mobile
- Text links only, no icons in nav

---

## Interaction & Motion

| Property   | Value           |
|------------|-----------------|
| Duration   | 150–250ms       |
| Easing     | ease-out        |
| Style      | Fast and subtle |

### Allowed

- Hover opacity changes
- Slight translateY(-2px) lifts
- Link underline animations

### Avoid

- Heavy animations
- Parallax
- Scroll hijacking
- Fancy loaders

---

## Technical Layer

Subtle engineering cues to signal depth without being gimmicky:

- Monospace font for tech stack, inline code
- Structured metadata sections: "System design", "Impact", "Stack"
- Slight grid usage in project sections
- Minimal use of tags/badges (monospace, no color fills)

---

## Content Tone

Write like: calm, precise, no hype.

```
❌ "Passionate developer who loves coding"
✅ "Built EV charging systems handling real-world transaction flows"
```

---

## Anti-Patterns

- Glassmorphism
- Gradients everywhere
- Overuse of cards
- Dribbble-style flashy UI
- Too many colors
- Centered EVERYTHING
- Heavy font weights everywhere

---

## Visual Checklist

| Feels like...              | ✅/❌ |
|----------------------------|-------|
| Calm                       | ✅    |
| Readable                   | ✅    |
| Slightly "book-like"       | ✅    |
| Technically credible       | ✅    |
| Flashy                     | ❌    |
| Template-y                 | ❌    |
| Startup-marketing heavy    | ❌    |

> "Design like you're writing a well-structured engineering doc, not a landing page."
