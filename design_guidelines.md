# Premium Hat Store - Design Guidelines

## Design Approach: Reference-Based (E-commerce Luxury)
Drawing inspiration from high-end e-commerce sites like Shopify's premium themes, luxury fashion brands, and artisan product showcases. Focus on sophisticated product presentation, rich storytelling, and tactile visual quality that conveys craftsmanship.

## Core Design Principles
- **Elevated Simplicity**: Clean layouts that let products and imagery breathe
- **Craftsmanship Focus**: Visual language emphasizing quality, detail, and heritage
- **Editorial Quality**: Magazine-style presentation with generous whitespace
- **Purposeful Restraint**: Sophisticated color palette avoiding over-designed elements

## Color Palette

**Light Mode:**
- Background: 0 0% 98% (warm off-white)
- Primary Text: 25 10% 15% (rich dark brown)
- Secondary Text: 25 8% 45% (warm gray)
- Accent: 25 35% 25% (deep cognac brown - for CTAs, highlights)
- Borders: 25 5% 88% (soft tan)
- Card Background: 0 0% 100%

**Dark Mode:**
- Background: 25 12% 8% (deep charcoal brown)
- Primary Text: 30 8% 92% (cream)
- Secondary Text: 30 6% 65% (warm light gray)
- Accent: 30 25% 55% (warm caramel)
- Borders: 25 8% 18%
- Card Background: 25 10% 12%

## Typography
- **Headings**: Playfair Display (serif) - 700 weight for sophistication
- **Body**: Inter or Lato (sans-serif) - 400/500 weights for readability
- **Scale**: H1: text-5xl/6xl, H2: text-4xl, H3: text-2xl, Body: text-base/lg
- **Line Height**: Generous 1.6-1.8 for body text, tighter 1.2 for headings

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, m-8, gap-12, py-20, etc.)
- Container: max-w-7xl with px-4/6/8 responsive padding
- Section Padding: py-16 mobile, py-24 desktop
- Component Gaps: gap-8 for grids, gap-4 for cards internally

## Component Library

**Navigation:**
- Sticky header with backdrop blur (backdrop-blur-md bg-white/90)
- Logo left, menu center, cart/search right
- Minimal navigation: Shop, Story, Craft, Contact
- Mobile: Slide-in drawer with elegant transitions

**Hero Section:**
- Full-width hero image (80vh) showcasing signature hat on model
- Centered overlay with brand tagline and dual CTAs
- Blurred background buttons (backdrop-blur-sm) with outline variants
- Subtle parallax scroll effect on hero image

**Product Gallery:**
- Masonry or 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Hover: Gentle image zoom (scale-105) with overlay showing price
- Card design: Product image, name (heading font), price, quick view button
- Filters: Horizontal pills above gallery (Style, Material, Color)

**Brand Story Section:**
- Asymmetric 2-column layout (60/40 split)
- Large lifestyle image paired with story text
- Pull quotes in heading font, enlarged for emphasis

**Sourcing & Craft Section:**
- 3-column feature cards with icons/images
- Materials, Process, Artisans as three pillars
- Each card: Image top, heading, description
- Rich imagery showing workshop, materials, hands crafting

**Product Detail Cards:**
- Large product image carousel (60% width)
- Sticky sidebar with product info, size selector, add to cart
- Accordion for specifications, care instructions, shipping

**Footer:**
- 4-column layout: About, Shop, Support, Connect
- Newsletter signup with elegant input styling
- Social icons, payment badges, copyright
- Background: Subtle texture or slightly darker shade

## Images

**Large Hero Image:** Yes - Full-width banner featuring model wearing signature hat in natural setting or artisan workshop. Should convey premium quality and craftsmanship. Dimensions: 1920x1080px minimum.

**Product Gallery:** 12-15 professional product photos with consistent white or neutral backgrounds, 1:1 aspect ratio (800x800px). Each hat photographed from front and angled view.

**Lifestyle Images:** 3-4 editorial-style photos showing hats in context - on models, in workshop, material close-ups. Use in Story and Craft sections.

**Detail Shots:** Close-up texture photography of materials (felt, leather bands, stitching) for Sourcing section.

**Workshop/Artisan Images:** 2-3 images showing hat-making process, tools, craftspeople at work.

## Interactions & Animations
- **Minimal approach**: Smooth transitions (duration-300) only
- Product hover: Image scale-105, fade-in overlay
- Button states: Subtle shadow lift on hover
- Scroll: Gentle fade-in for sections (intersection observer)
- NO carousel auto-play, NO distracting parallax beyond hero

## Accessibility & Responsive
- Dark mode toggle in header (respects system preference)
- Focus states: 2px accent color ring on all interactive elements
- Mobile-first: Stack columns, hamburger menu, touch-friendly 44px tap targets
- Tablet: 2-column grids, adjusted spacing
- Desktop: Full multi-column layouts, hover states active

This design creates an elevated, boutique shopping experience that emphasizes product quality, brand heritage, and artisanal craftsmanship while maintaining modern e-commerce functionality.