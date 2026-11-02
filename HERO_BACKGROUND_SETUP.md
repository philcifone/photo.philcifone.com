# Hero Background Image Setup

## Overview
This document describes how the hero background image was set up on the landing page with proper text legibility.

## Implementation Details

### Background Image
- **Image Used**: `Dreaming+of+a+Beautiful+Furure+World_36x36%281%29.jpg`
- **Original Location**: `/src/gallery/abstract/`
- **Public Location**: `/public/images/hero-background.jpg`

### Why Copy to Public Folder?
Images in Astro's `/public` folder are served directly without processing. This is the recommended approach for background images used in CSS, as:
1. The URL path is predictable and stable
2. No import processing needed
3. Works reliably across different build configurations

### File Path Resolution
The site is configured with a base URL in `astro.config.mts`:
```javascript
base: 'astro-photography-portfolio'
```

Therefore, the background image URL must include both:
- The `${base}` variable (resolves to `/astro-photography-portfolio`)
- A leading slash before `images/`
- Final path: `${base}/images/hero-background.jpg`

### Component Structure (`LandingHero-1.astro`)

The hero section consists of two main parts:

#### 1. Background Layer
```astro
<div
  class="absolute top-0 bottom-0 left-0 right-0 z-0"
  style={{
    backgroundImage: `url(${base}/images/hero-background.jpg)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    opacity: 0.3,
  }}
>
</div>
```

**Key settings:**
- `opacity: 0.3` - Makes background subtle (30% opacity)
- `backgroundSize: 'cover'` - Ensures image fills entire area
- `backgroundPosition: 'center'` - Centers the image
- `z-0` - Places background behind content

#### 2. Text Content Layer
```astro
<div class="absolute left-0 right-0 z-0 flex justify-center items-center">
  <div class="text-center mb-12 relative z-10">
    <div class="bg-white/80 backdrop-blur-sm p-8 rounded-lg shadow-lg">
      <!-- Text content here -->
    </div>
  </div>
</div>
```

**Key features:**
- `flex justify-center items-center` - Centers the text box horizontally
- `bg-white/80` - Semi-transparent white background (80% opacity)
- `backdrop-blur-sm` - Adds subtle blur effect for modern glass-morphism look
- `rounded-lg shadow-lg` - Rounded corners and shadow for visual depth
- `z-10` - Places text above the background image

## Adjusting Opacity

### Background Image Opacity
To adjust how visible the background image is:
- Current value: `opacity: 0.3` (30%)
- Lower values (e.g., 0.2) = more subtle background
- Higher values (e.g., 0.5) = more visible background
- Range: 0 (invisible) to 1 (fully visible)

### Text Box Opacity
To adjust the text box background transparency:
- Current value: `bg-white/80` (80% opacity)
- Options: `bg-white/70`, `bg-white/90`, etc.
- Range: 0 to 100 in increments of 10

## Other Changes Made

### Removed FeaturedWorkScroll
The `FeaturedWorkScroll` component was removed from the landing page (`index.astro`) to simplify the hero section.

### Changed Photography to Painting
Updated all references throughout the site:
- **FeaturedGallery.astro**: "photographs from various adventures" → "paintings from various collections"
- **collections/[...collection].astro**: "collection of photographic works" → "collection of paintings"

## Troubleshooting

### Image Not Showing?
1. Verify image exists in `/public/images/hero-background.jpg`
2. Check that path includes `${base}/images/` (with leading slash)
3. Ensure dev server was restarted after adding image to public folder
4. Check browser console for 404 errors

### Text Not Centered?
1. Verify parent container has `flex justify-center items-center`
2. Check that the section has proper height (`min-h-screen`)

### Text Not Readable?
1. Increase text box opacity: change `bg-white/80` to `bg-white/90`
2. Decrease background opacity: lower the `opacity` value
3. Increase padding: adjust `p-8` to `p-10` or higher
