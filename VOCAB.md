# VOCAB

Terms for photo.philcifone.com, so we both use the same words. Add to it as
the project grows.

## Design

- **Design tokens**: named values (colours, fonts, sizes) defined once as
  CSS custom properties (`--paper`, `--accent`, `--bar`) and used everywhere
  else. Change the token, and every use changes. Here they live in
  `src/styles/global.css` and mirror philcifone.com's `tokens.css`.
- **Top bar**: the header across the top of every page (`SiteHeader.astro`).
  Shared by philcifone.com, photo. and glitchRx.
- **Name tab**: the dark tab at the top bar's left with "Phil Cifone" on it.
  It links home.
- **Page tab** (or current-page tab): the green tab that marks where you are.
- **Hanging tab**: any tab that hangs from the top edge of the screen and
  curves up into it (both of the above).
- **Frosted / backdrop blur**: a translucent surface that blurs whatever is
  behind it (`backdrop-filter: blur()`). The top bar and the panels use it.
- **Panel**: the translucent dark card (`Panel.astro`) with the hard offset
  shadow.
- **Hard (offset) shadow**: a shadow with no blur, moved down and right
  (`box-shadow: 8px 8px 0 …`), so it reads as a solid shape.
- **Hairline**: a 1 px rule or border.
- **Accent**: the one highlight colour, Gruvbox green `#98971a`.
- **Label**: the small uppercase mono text style (`.label`) for metadata such
  as counts and captions.

## Gallery

- **Collection** (also "roll" in the hero code): a named set of photos, such
  as Night or Street. Defined in `src/gallery/gallery.yaml`.
- **Filter tabs** (`CollectionTabs.astro`): the buttons above the grid that
  show one collection.
- **Masonry grid**: the photo grid; columns of photos at their natural
  heights (CSS multi-column layout).
- **Lightbox**: the full-screen photo viewer (GLightbox).

## The hero

- **Hero**: the big first section of the home page.
- **Stage**: the box the hero photo is drawn in, sized like
  `background-size: cover` so things can be placed in photo coordinates.
- **Container query units (`cqw`)**: sizes relative to a container's width
  rather than the window's. The hero uses them so the fence text stays
  locked to the photo at any size.
