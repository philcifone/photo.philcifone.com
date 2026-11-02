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

### Design: Gruvbox dark, translucent panels + tmux bar
- Colors are Gruvbox dark, exposed as Tailwind `gb-*` colors (`tailwind.config.js`) and `--gb-*` CSS variables (`global.css`): `bg`, `bg1`, `fg`, `green` (#98971a, primary), `green-bright`, `gray`, `yellow`
- Fonts: Young Serif for names, headings and prose; Courier Prime (`font-mono`) for chrome (nav, edge print, filters, captions, years)
- The terminal theme was toned down on 2026-10-31: no shell prompts, blinking cursor, typing intro or filename titles. Only the navbar stays terminal-like. A literal film-strip edge (sprocket holes, frame numbers) on every panel was tried and dropped as too much; keep it understated. The old version is in `../archive/photo-terminal-theme-2026-10-31.tar.gz`
- `Panel.astro`: translucent dark panel (`bg-gb-bg/70` + backdrop blur, so the page photo shows through like a terminal window) with a hard black offset box-shadow; use it instead of hand-rolled cards. Don't put a shadow box *behind* it, it would show through
- `.edge-print` (global.css): small letterspaced uppercase yellow mono, for labels, counters and photo captions
- `NavBar.astro` is a tmux-style status bar; number keys 0-4 switch windows (4:blog links out to negativeearth.net) (`src/scripts/shortcuts.ts`)
- `Gallery.astro` wraps the edge-print counter (`▸ <roll> · <n> frames`), `CollectionTabs` and `PhotoGrid`; filtering updates the roll name and count
- Never put effects or overlays on the photos themselves; there is no ambient motion, and everything respects `prefers-reduced-motion`

### Global Styles
- `src/styles/global.css`: Base styles, Gruvbox variables, `.edge-print`
- `src/styles/glightbox-custom.css`: Lightbox styling (Gruvbox overlay, mono caption, slide counter)

## Routes and Pages

- `/` (index.astro): Hero (`LandingHero-1.astro`) with a numbered index of collections ("rolls"), followed by the gallery
  - The hero is a scene: the photo becomes a "stage" (background-size: cover done by hand, `container-type: inline-size`) and the index sits on the fence in perspective (`perspective() rotateY()` plane) as solid black "lifted" letters: a drop shadow cast on the fence plus a thin cream edge top-left (`.lifted`; `--ink`/`--ink-hover` on `.hero-stage`). Spray-paint versions (blend modes, SVG roughen filter, yellow fill + outline) were tried and dropped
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
