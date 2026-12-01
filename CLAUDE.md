# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a photography/art portfolio website built with Astro, showcasing collections of paintings organized in a gallery format. The site uses a masonry-style grid layout with lightbox viewing capabilities.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Lint code
npm run lint

# Format code with Prettier
npm run prettier

# Generate gallery.yaml from images
npm run generate
```

## Deploying

Build locally and rsync `dist/` to resilvr (ssh alias `resilvr`, 50.116.49.45), where nginx serves `/var/www/photo.philcifone.com/dist` behind Cloudflare (HTML isn't cached):

```bash
npm run build
rsync -avzc --delete --dry-run dist/ resilvr:/var/www/photo.philcifone.com/dist/   # check the "deleting" lines
rsync -avzc --delete dist/ resilvr:/var/www/photo.philcifone.com/dist/
```

`--delete` removes pages that no longer exist; if one had real URLs, add a redirect in `astro.config.mts` (`pageRedirects`) first. A backup of the site from before the 2026-10-31 hero redesign is at `~/photo.philcifone.com-dist-2026-10-31.tgz` on the server.

## Gallery System Architecture

The gallery system is the core of this application and has a specific workflow:

### Image Organization
- Images are stored in `src/gallery/<collection-name>/` directories
- Each collection is a separate subdirectory (e.g., `live`, `street`, `night`, `people`)
- All gallery metadata is defined in `src/gallery/gallery.yaml`

### Gallery.yaml Structure
This YAML file defines:
- `collections`: Array of collection metadata (id, name)
- `images`: Array of image entries with:
  - `path`: Relative path from `src/gallery/`
  - `meta`: Object with title, description, and collections array
  - `exif`: Optional EXIF data (auto-generated)

### Gallery Generation Script
The `npm run generate` command (runs `src/data/gallery-generator.ts`) will:
- Scan `src/gallery/` for image files
- Merge with existing `gallery.yaml` (preserving manual metadata)
- Extract EXIF data from images
- Create/update `gallery.yaml` with discovered images

**Important**: When adding new images, you can manually update `gallery.yaml` OR run `npm run generate` to auto-discover them, then add titles/descriptions afterward.

### Data Flow
1. `imageStore.ts` loads `gallery.yaml` and matches paths to actual image imports
2. Uses Vite's `import.meta.glob()` to eagerly load all images from `src/`
3. `getImages()` function filters by collection and returns `Image[]` objects
4. `getCollections()` returns available collections plus built-in "featured" collection

### Featured Collection
- Special collection ID: `'featured'`
- Images can belong to multiple collections simultaneously
- To feature an image, add `featured` to its `collections` array in `gallery.yaml`

## Photo Grid System

The gallery uses a CSS-based masonry layout system:

### PhotoGrid Component
- Located in `src/components/PhotoGrid.astro`
- Renders images with GLightbox integration for zoom/lightbox
- Collection filtering handled by `src/scripts/photo-grid.ts`; `CollectionTabs.astro` syncs the active tab with the `#gallery/<id>` hash

### Layout Algorithm
- Uses CSS multi-column layout for masonry effect
- Fully responsive with breakpoints:
  - Mobile (<768px): 1 column, full width
  - Tablet (768px+): 2 columns
  - Desktop (1024px+): 3 columns
  - Large desktop (1280px+): 4 columns
- Images maintain their natural aspect ratios
- CSS `break-inside-avoid` prevents images from splitting across columns
- Pure CSS implementation - no JavaScript layout calculations needed

### Image Optimization
Images are processed through Astro's Image component with:
- Multiple widths: `[400, 800, 1200]`
- WebP format conversion
- Quality: 75
- Lazy loading
- Responsive sizes attribute for optimal loading based on column count

## Site Configuration

### site.config.mts
Central configuration for site metadata:
- `title`: Site title
- `owner`: Owner name (used in meta tags)
- `profileImage`: Path to profile image
- `socialLinks`: Array of social media links with icons
- `favicon`: Favicon filename

### astro.config.mts
- `site`: Production domain URL
- `base`: Base path for routing (empty for root domain)
- Vite integration with TailwindCSS plugin

## Styling

### Design: philcifone.com's look, dark, with translucent panels
- Unified with philcifone.com (`../www`) and glitchRx on 2026-11-30. The terminal theme (tmux bar, number-key shortcuts, `>`/`▸` markers, `[n]` counts, yellow edge print) is gone; the old version is in git (`0fcb122`) and `../archive/photo-terminal-theme-2026-10-31.tar.gz`
- Colors: the apex's dark theme. Tokens in `global.css` (`--paper`, `--card`, `--ink`, `--muted`, `--rule`, `--accent`, `--accent-ink`) and the same values as Tailwind `gb-*` colors in `tailwind.config.js` (`bg`, `bg1`, `fg`, `green`, `green-bright`, `gray`, `rule`). Keep both in step with `../www/src/styles/tokens.css`. Dark only, whatever the system setting
- Fonts (the family standard): Young Serif for headings, Outfit (`font-sans`, the body default) for text, Courier Prime (`font-mono`) for metadata (counts, years, notes, captions)
- `SiteHeader.astro`: the family top bar, ported from `../www/src/components/SiteHeader.astro` (pattern: `~/.claude/patterns/top-bar.md`). Keep the two in step. On wide screens it's fixed rather than sticky, so the hero runs under it; on phones and tall screens (`max-aspect-ratio: 4/5`, the hero's fence layout) it sits above the photo and scrolls away. `--bar` (44px, the family height since 2026-12-01; was 52px) is in `global.css`; `.page-top` gives CV and About the right top padding for either case. On the home page, Gallery takes the green tab while the gallery is on screen (`aria-current="location"`)
- Rounded corners everywhere (2026-11-30): `--radius` 14px (cards), `--radius-sm` 10px (controls), `--radius-photo` 8px (grid tiles; set it to 0 for square photos), in `global.css`
- `CollectionTabs.astro`: a glitchRx segmented control (grey track set slightly in, inactive words faded to `#bdae93`, chosen segment raised in the accent green), always ONE row: centred when it fits, sliding sideways with faded edges when it doesn't (phones), and scrolled to show the chosen collection. No counts. Chosen from a mockup of six options on 2026-11-30 (https://claude.ai/artifact/4U9E1sY2xt6EshoafYgNu5); wrapping onto several rows, per-tab inset shadows and dividers were all tried and dropped
- `Panel.astro`: translucent dark panel (`bg-gb-bg/70` + backdrop blur, rounded) with a hard black offset box-shadow and no border; use it instead of hand-rolled cards. Don't put a shadow box *behind* it, it would show through
- `.label` (global.css): small uppercase mono in `--muted`, the apex's metadata style, for labels, counters and photo captions
- `Gallery.astro` wraps `CollectionTabs` and `PhotoGrid` (the "<roll> · <n> frames" counter was removed 2026-11-30)
- Never put effects or overlays on the photos themselves; there is no ambient motion, and everything respects `prefers-reduced-motion`

### Global Styles
- `src/styles/global.css`: fonts, tokens, base styles, `.label`
- `src/styles/glightbox-custom.css`: Lightbox styling (dark overlay, mono caption, slide counter)

## Routes and Pages

- `/` (index.astro): Hero (`LandingHero-1.astro`) with a numbered index of collections ("rolls"), followed by the gallery
  - The hero is a scene: the photo becomes a "stage" (background-size: cover done by hand, `container-type: inline-size`) and the index sits on the fence in perspective (`perspective() rotateY()` plane) as cream Outfit 450 letters on a glass card (`.glass` / `.fence-card`: the page colour at 30%, `blur(0.8cqw)`, radius 1.1cqw, no shadow), with a light drop shadow (`.lifted`; `--ink`/`--ink-hover` on `.hero-stage`). On desktop the name gets the same card (`.hero-title::before`); on phones the name is centred over the contents and the fence card reaches up behind it. Chosen 2026-11-30 in the Fence Legibility Lab mockup (https://claude.ai/artifact/5jFYUnFUR996uSN9gZHSrV). Earlier tries: black letters with a light rim straight on the fence (hard to read), spray paint (blend modes, SVG roughen filter, yellow fill + outline)
  - Wider than 4:3: full screen, stage centred, name and button flat over the trees on the right. 4:5 to 4:3: the whole photo at full width (hero is 75vw tall), same layout
  - 4:5 and narrower (phones, tablets upright): the left 60% of the photo (fence, post, edge of the trees) at full width, so the hero is 125vw tall and the gallery starts below it. The name sits on the fence in plain green (drop shadow, no outline) above a larger index; the button is at the bottom
  - Wider than 12:5 (ultrawide): the old title-card panel over a fixed photo
  - Every size is in stage `cqw` (1 photo px = 1/12 cqw) and the numbers are measured from `MC1021-2-1.webp` (1200×900), so **changing the hero photo means re-measuring the fence**. The stage scrolls with the page; it isn't fixed

The gallery lives only on the homepage. `#gallery/<id>` opens it filtered to a collection (the hero's roll index uses this, and the filter tabs update it). The old `/collections/<id>` pages are gone; `astro.config.mts` generates redirects from them to `/#gallery/<id>` using the ids in `gallery.yaml`.

## Testing

Tests use Vitest and are located in `src/data/__tests__/`:
- `imageStore.test.ts`: Tests for image loading and filtering
- `galleryGenerator.test.ts`: Tests for gallery generation logic
- `galleryEntityFactory.test.ts`: Tests for YAML entity creation
- Test fixtures in `src/data/__tests__/gallery/`

## Pre-commit Hooks

Configured via `.pre-commit-config.yaml`:
- Trailing whitespace removal
- End-of-file fixing
- YAML validation
- Large file checks (excludes `src/gallery/`)
- Prettier formatting
- ESLint linting

## Key Dependencies

- **Astro**: Static site framework
- **GLightbox**: Lightbox/image viewer
- **exifr**: EXIF data extraction
- **js-yaml**: YAML parsing for gallery metadata
- **lucide-astro**: Icon components
- **TailwindCSS**: Utility-first styling

## Important Notes

- The "base" URL path is handled via `import.meta.env.BASE_URL` - always use the `toPath()` helper in layouts for proper URL construction
- Images in `public/` are served as-is (e.g., hero backgrounds), while gallery images go in `src/gallery/` for processing
- Collection filtering happens client-side using data attributes
- The masonry layout is purely CSS-based, providing excellent performance and natural image aspect ratios
