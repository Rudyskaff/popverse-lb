# Design Guidelines: Premium Funko Pop E-Commerce Website

## Design Approach
**Dark Modern Collector Theme** - Premium, cinematic, playful but not childish aesthetic targeting serious collectors.

## Color System
- **Background**: `#0f0f0f` (near black)
- **Cards/Panels**: `#1a1a1a`
- **Text**: `#f5f5f5`
- **Primary Accent**: `#FFD700` (gold) - for CTAs, highlights, badges
- **Secondary Accent**: `#E63946` (deep red) - for urgency, rare items

## Typography
- **Headings**: Poppins (600 weight) via Google Fonts
- **Body**: Inter (400/500 weight) via Google Fonts
- Use hierarchy: Large cinematic headlines on hero, clear section titles, readable product text

## Component Design

### Buttons
- Border radius: `10px`
- Bold text
- Hover: Gold glow effect + subtle scale to `1.03`
- Buttons on images: Add backdrop blur to background, no additional hover effects needed

### Product Cards
- Display: Product image, title, collection name, price, badge, "Add to List" button
- Badges: BEST SELLER (gold), RARE (deep red), LOW STOCK (orange/red), NEW (gold)
- Hover state: Lift with shadow + slight scale up
- Clean, modern card design on `#1a1a1a` background

### Navigation
- Sticky header with logo and navigation links
- Links: Home, Shop, Collections, How It Works, FAQ, Contact
- Mobile: Hamburger menu
- Dark background with gold accent on active/hover states

## Layout Strategy

### Homepage
**Hero Section**:
- Large cinematic hero banner with background image or gradient
- Headline: "Authentic Funko Pops — Pre-Order • Collect • Enjoy"
- Subtext: "Original boxes, secured pre-orders, delivery ≈ 20 days in Lebanon."
- Two CTAs: "Browse Best Sellers" (scroll to section) + "How It Works" (navigate to page)

**Product Showcases** (3 sections):
- **Best Sellers**: 4-column grid on desktop, carousel/slider on mobile
- **Rarest / Hard to Find**: Same layout pattern
- **Almost Out of Stock**: Same layout pattern

### Collections Hub Page
- Large category tiles in grid layout
- 8 major categories: Anime, Fantasy, Superhero, Games, Disney, Pixar, Horror, Movies & Series
- Each tile is clickable and leads to filtered product grid
- Visual hierarchy with category icons or representative images

### Shop Page
- Top filter bar with:
  - Category dropdown (8 main categories)
  - Sub-category dropdown (dynamically populates)
  - Sort options: Newest, Price Low→High, High→Low, Rarity
  - Search bar (search by name/number)
- Product grid below filters
- Pagination or "Load more" button

### How It Works Page
- Explain 20-day pre-order delivery process
- Payment methods section (specific to Lebanon)
- Visual timeline or step-by-step process
- Trust-building content with icons

### FAQ Page
- Collapsible accordion sections
- Categories: Ordering, Delivery, Authenticity, Payments
- Dark theme with gold accents on active items

### Contact Page
- Contact form (name, email, message)
- Business information
- Clean, centered layout

## Spacing & Rhythm
- Mobile-first approach
- Generous spacing on desktop (maintain premium feel)
- Consistent padding: Use 16px, 24px, 32px, 48px, 64px units
- Section padding: `py-16` to `py-24` on desktop, `py-8` to `py-12` on mobile

## Images
**Hero Section**: Large cinematic background image featuring Funko Pop collectibles in dramatic lighting. Dark, moody aesthetic with spotlight effect.

**Product Cards**: Individual Funko Pop product photography on clean backgrounds. Square or portrait orientation.

**Category Tiles**: Representative images for each collection category (e.g., anime characters for Anime, superheroes for Superhero category).

## Responsive Behavior
- **Desktop (1024px+)**: 4-column product grids, full navigation bar, spacious layouts
- **Tablet (768px-1023px)**: 3-column grids, condensed navigation
- **Mobile (<768px)**: Single column, carousels for product showcases, hamburger menu

## Performance
- Lightweight, fast loading
- Optimize images
- Minimal animations (only product card hovers and button interactions)
- Vanilla JS (no frameworks)

## Key Interactions
- Smooth scrolling to sections
- Product card hover effects (shadow + scale)
- "Add to List" button adds to cart (no page reload)
- Filter changes update product grid instantly
- Mobile carousel swipe for product showcases