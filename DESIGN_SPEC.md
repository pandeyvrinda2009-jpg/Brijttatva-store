# Brijttatva Storefront — Design Spec & Architectural Blueprint

Derived from structural, typographic, chromatic, and interactive analysis of `https://bilyzna-shop.com.ua/` and adapted faithfully for **Brijttatva** (`@brijttatva.store`, Dampier Nagar, Mathura — artisanal cow-dung & botanical incense sticks, dhoop sticks, cones, and sacred pooja kits for devotees and yoga centres).

---

## 1. Layout & Section Architecture

- **Global Container & Canvas**:
  - Centered `.container`: `max-width: 1280px`, horizontal padding `16px` (`width: 100%; margin: 0 auto`).
  - Ambient background layer (`.circle-wrapper` / `.circles-bg`): Five oversized concentric organic circle SVGs (`1990px × 1988px`, stroke `#faeae6`) positioned alternately left/right behind sections, hidden below `767.98px`.
- **Header (`<header class="header">`)**:
  - Fixed full-width top bar (`position: fixed; top: 0; left: 0; z-index: 1500`), background `#fdf9f8`, desktop padding `27px 0` (mobile `<= 991.98px`: `12px 0`), `--header-height: 100px` desktop / `60px` mobile.
  - Scroll hide/reveal behavior: hides upward (`transform: translateY(calc(-100% - 10px))`) when scrolling down past threshold, reveals smoothly (`transition: transform 0.4s ease`) on scroll up.
  - Structure: Brand logo mark left (`Brijttatva` wordmark + lotus/flame emblem, max-width `145px`), clean single-line navigation links in center (`Shop`, `Incense`, `Dhoop`, `Yoga & Bulk`, `Journal`, `About`), utility controls right: Search trigger, Account/Saved link with badge counter, Cart trigger with live item counter, and Hamburger Menu button (`menu-btn`) opening the full-screen navigation drawer (`menu`).
- **Homepage Section Order**:
  1. **Hero Showcase (`.hero`)**: Multi-slide editorial hero carousel (`min-height: 481px`, desktop `padding-bottom: 70px`). Two-column flex split (`.hero__row`): left `.hero__col._col-content` (headline `.main-title` with `.title-circle` behind left edge + `.italic-low` serif emphasis + primary `.btn.btn-primary` CTA), right `.hero__col._col-pictures` (large `394px` portrait `.hero__picture-large` with overlapping right-edge `.hero__picture-small` `162px` inset frame). Bottom numeric circle pagination (`01`..`04` on desktop with `#bd3230` active ring; `4px` expanding to `42px` `#161616` bar indicators on mobile).
  2. **New Arrivals Carousel (`.novelties`)**: `padding: 74px 0` (mobile `30px 0`). Header row with centered `.section-title` + `.title-circle` and right-aligned `.btn-link-primary` ("View Catalog" with sliding `#bd3230` arrow circle). Horizontal 4-card slider with floating `.btn-slider-secondary` prev/next buttons (`56px` `#ffebe5` circles on desktop, `22×50px` `#bd3230` edge tabs on tablet/mobile).
  3. **Exclusive Category Tiles (`.category-tiles`)**: `padding-block: 75px` (mobile `30px`). 6-tile asymmetric grid (3 columns on desktop, `padding-inline: 15px/24px`, middle column items `2` & `5` vertically offset downward by `30px`–`70px` for editorial rhythm; mobile `< 768px` uses named 2-column CSS Grid `grid-template-areas` across 14 rows). Tiles feature full-bleed imagery, subtle bottom scrim, hover `scale(1.05)`, and title color transition to `#bd3230`. Tile 3 features warm sandalwood backdrop `#d7a267`.
  4. **Popular Products Tabbed Showcase (`.popular`)**: `padding: 84px 0 75px` (mobile `30px 0`). Centered `.section-title`, interactive tab bar (`.tabs-slider-buttons` — `Best Offers`, `New Arrivals`, `Best Sellers`, `Yoga & Ashram`) with `#bd3230` floating dot (`:before`) and underline indicator, plus right `.btn-link-primary`. 4-column desktop grid (`.popular__row`, `.popular__col` 25% → 33.33% → 50% → 100%) using `_large` product cards that reveal `.product-card__bottom` (Pack/Weight variant selector + "Add to Cart" button) smoothly on hover on desktop and remain visible on touch viewports.
  5. **Secondary Split Banner (`.banner-secondary`)**: `padding: 75px 0 83px`. Full-container 50/50 split wrapper with serene `#bcd8ea` sky-mist surface: left full-height imagery, right centered headline (with `.italic-low` line break) and `.btn.btn-primary` CTA for Yoga Centres, Ashrams & Wholesale Devotee Packs.
  6. **Rituals & Wisdom Journal (`.articles`)**: `padding: 83px 0`. Header row with `.section-title` and circular `.btn-slider-primary` (`56px`, `#ffebe5`) prev/next controls, followed by a 3-column article card slider (`395/202` image aspect ratio, 2-line uppercase title, muted date, excerpt).
  7. **Devotee & Yoga Teacher Reviews (`.feedback`)**: Header row with `.section-title` and `.btn-slider-primary` controls; 3-column slider of `.feedback-card._simplify` blocks with soft sage-mint `#cdeada` surface (`padding: 45px 30px`), reviewer name/city/studio, and serene quote.
  8. **Instagram Community Strip (`.instagram`)**: `padding: 80px 0 148px`. Header row with `.section-title` + prev/next buttons, intro copy, `@brijttatva.store` red link with Instagram glyph, and horizontal gallery slider floating over a full-bleed `#fce9e3` warm blush-cream lower backdrop (`::after`, `width: 100vw`).
  9. **Footer (`.footer`)**: `padding-top: 56px`, `#fff` surface. Multi-column flex layout: About Brijttatva (Dampier Nagar, Mathura heritage), Shop categories, Help & Info links (using `.link-secondary._sm` hover-slide arrow), Contacts (phone/email/Instagram/Dampier Nagar address), and Hours (Mon–Sat `9:00 – 19:00`, Sun `10:00 – 15:00` / Temple hours). Bottom copyright bar with privacy & shipping policy links.

---

## 2. Typography (Google Fonts)

- **Display / Headings**: `'Playfair Display', Georgia, serif`
  - `.main-title`: `56px` desktop (`36px` tablet, `26px` mobile), weight `400`, `line-height: 120%`, `text-transform: uppercase`, color `#161616`.
  - `.section-title`: `40px` desktop (`24px` below `768px`), weight `400`, `line-height: 120%`, `text-transform: uppercase`, centered on desktop, start-aligned on mobile.
  - `.italic-low`: `font-style: italic; text-transform: lowercase;` for poetic contrast inside display headlines.
- **UI & Body**: `'Manrope', sans-serif`
  - `body`: `16px`, weight `400`, `line-height: 120%` (prose blocks `150%–160%`), color `#161616`.
  - Buttons (`.btn`): `14px`, weight `700`, `line-height: 100%`, `text-transform: uppercase`, `letter-spacing: 0.03em`.
  - Product Card Title: `14px`, `line-height: 120%`, `text-transform: uppercase`, 2-line clamp.
  - Product Card Price: `14px`, weight `800`, `font-variant-numeric: tabular-nums`.
  - Secondary nav links (`.link-secondary._lg`): `16px` weight `500`; `._sm`: `14px` weight `400`, color `#858585`.

---

## 3. Color Palette (Exact Hex Values)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#fdf9f8` | Primary page & fixed header background |
| `--bg-white` | `#ffffff` | Product cards, footer, dropdown panels, drawers |
| `--bg-blush` | `#ffebe5` | `.title-circle`, slider nav buttons, clear button circle, active mobile tab pills |
| `--bg-blush-band` | `#fce9e3` | Instagram section lower full-bleed backdrop band |
| `--bg-sky-mist` | `#bcd8ea` | Secondary split banner (`.banner-secondary__wrap`) |
| `--bg-sage-mint` | `#cdeada` | Testimonial / review cards (`.feedback-card__content`) |
| `--bg-sandalwood` | `#d7a267` | Featured category tile surface |
| `--stroke-circles` | `#faeae6` | Ambient rotating background rings |
| `--ink-primary` | `#161616` | Headlines, body text, icons, active borders |
| `--ink-muted` | `#858585` | Secondary links, dates, old prices, subtle labels |
| `--border-hairline` | `#e4e4e4` | Product card image frames, accordion dividers |
| `--accent-primary` | `#bd3230` | Primary CTAs, hover titles, active pagination ring, wishlist fill, discount prices |
| `--accent-hover` | `#cf4a48` | Primary CTA & slider button hover state |
| `--rose-soft` | `#eab8b7` | Muted strokes & mobile tab pill text |

---

## 4. Imagery Style & Composition

- **Aspect Ratios**:
  - Hero large portrait: `394 × 531` (`~3:4`), overlapped by small secondary `162px` portrait card (`translateX(50%)`).
  - Product cards: `256 / 310` (`~4:5`) inside `1px solid #e4e4e4` crisp frame with `object-fit: cover`.
  - Category tiles: `1 / 1` top row, `1 / 1.15`–`1 / 1.25` staggered second row, sharp rectangular architectural edges (`border-radius: 0`).
  - Journal cards: `395 / 202` (`~2:1` editorial landscape).
  - Instagram cards: `1 / 1` square with subtle top-right `@brijttatva.store` emblem overlay.
- **Overlays & Scrims**: Clean photography with zero clutter; category tiles use a bottom contrast gradient scrim (`rgba(22,22,22,0.55)` to transparent) for crisp white uppercase titles that shift cleanly or reveal action on hover.

---

## 5. Animations & Interactions

- **Ambient Rotation (`.rotation`)**: `@keyframes circlesBg` continuous `20s linear infinite` `0 -> 360deg` rotation on `#faeae6` SVG ring groups.
- **Header Scroll Direction**: `transform: translateY(calc(-100% - 10px))` over `0.4s ease` on downward scroll; smoothly slides back on upward scroll.
- **Scroll Reveal**: Subtle intersection-observer reveal (`opacity: 0 -> 1`, `translateY(18px) -> 0`, `0.55s cubic-bezier(0.16, 1, 0.3, 1)`), respecting `prefers-reduced-motion`.
- **Link & Button Micro-interactions**:
  - `.btn-link-primary:hover .icon-box`: `translateX(16px)` over `0.2s ease`.
  - `.link-secondary:hover`: arrow SVG fades in (`opacity: 0 -> 1`) and text shifts right (`translateX(23.5px)`) over `0.3s ease`.
  - `.product-card._large:hover .product-card__bottom`: reveals quick pack selector + Add to Cart (`translateY(-10px) -> 0`, `opacity: 0 -> 1`, `0.35s ease`).
  - `.tabs-slider-buttons__btn._active:before`: `#bd3230` dot rises smoothly (`0.5s ease`).
  - `.category-tiles__card:hover img`: gentle `scale(1.05)` zoom (`0.45s ease`).

---

## 6. Responsive Breakpoints

- `<= 1199.98px`: Condensed header spacing, category tile padding `16px`.
- `<= 991.98px`: Mobile header (`60px` height), `.hero__col._col-content` overlays `.hero__col._col-pictures` with `hsla(0,0%,9%,0.65)` scrim & white text, `.hero__picture-small` hidden, `.popular__col` 3-col → 2-col, `.product-card__bottom` always visible, `.footer__wrap` wraps into 2-column blocks.
- `<= 767.98px`: `.circles-bg` hidden, `.title-circle` shrinks `72px -> 40px`, `.section-title` shrinks `40px -> 24px` left-aligned, `.category-tiles__grid` switches to 2-column asymmetric 14-row CSS Grid, `.banner-secondary__wrap` stacks vertically, hero pagination converts to `4px -> 42px` linear bars.
- `<= 575.98px`: Compact section vertical padding (`30px`), `.popular__col` 2-up tight product grid (`gap: 8px`), touch-friendly `44px+` controls.
