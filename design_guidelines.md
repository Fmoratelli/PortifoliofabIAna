# Design Guidelines for fab[IA]na Portfolio Website

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern portfolio websites like Behance, Dribbble, and contemporary agency sites with a focus on AI/creative services positioning.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary:**
- Background: 15 8% 8% (deep charcoal)
- Surface: 220 13% 15% (dark slate)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 0 0% 70% (light gray)

**Brand Colors:**
- Primary: 260 85% 65% (vibrant purple)
- Secondary: 200 100% 70% (cyan blue)
- Accent: 320 90% 75% (magenta pink)

**Gradients:**
- Hero gradient: Purple to cyan (260 85% 65% to 200 100% 70%)
- Card highlights: Subtle purple to pink gradients on borders
- Background accents: Very subtle radial gradients in dark areas

### B. Typography
**Primary Font:** Inter (Google Fonts)
- Headings: 600-700 weight
- Body: 400 weight
- Captions: 300 weight

**Hierarchy:**
- H1: 3xl-4xl (hero titles)
- H2: 2xl-3xl (section headers)
- H3: xl-2xl (card titles)
- Body: base-lg
- Captions: sm

### C. Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 6, 8, 12, 16
- Component padding: p-6, p-8
- Section spacing: my-12, my-16
- Element margins: m-2, m-4, m-6
- Grid gaps: gap-6, gap-8

**Grid System:**
- Desktop: 3-column portfolio grid
- Tablet: 2-column layout
- Mobile: Single column

### D. Component Library

**Navigation:**
- Fixed header with blur backdrop
- Logo with gradient text effect
- Smooth scroll navigation links
- Mobile hamburger menu

**Hero Section:**
- Full viewport height
- Gradient text treatment for "fab[IA]na"
- Two CTA buttons: primary (filled) and secondary (outline with blur background)
- Subtle particle/grid background animation

**Portfolio Cards:**
- Dark surface with gradient borders
- Hover effects with lift and glow
- Tech stack badges with subtle backgrounds
- Modal overlay for detailed case studies

**Process Section:**
- Horizontal timeline on desktop
- Vertical flow on mobile
- Icon-based step indicators
- Connecting lines with gradient treatment

**Contact Section:**
- WhatsApp integration button
- Social links with hover animations
- Professional contact form

### E. Visual Enhancements

**Blur Effects:**
- Header backdrop blur
- Button backgrounds on hero images
- Modal overlays

**Gradients:**
- Text gradients for brand elements
- Border gradients on cards
- Background gradients for section dividers

**Animations:**
- Minimal fade-in on scroll
- Hover transformations (lift, glow)
- Smooth transitions (300ms ease)

## Images
**Hero Background:** Large abstract/geometric background image with dark overlay to ensure text readability. The image should complement the purple-cyan gradient theme.

**Portfolio Projects:** High-quality mockups/screenshots for each project showcasing UI/UX work and AI implementations.

**Process Icons:** Clean, minimal icons for each process step (Discovery, Strategy, Creation, Launch).

**No large hero image** - the hero section relies on gradient backgrounds and typography for visual impact.

## Key Design Principles
- **Contrast:** High contrast between text and backgrounds for readability
- **Hierarchy:** Clear visual hierarchy using size, weight, and color
- **Consistency:** Unified spacing, typography, and color usage
- **Minimalism:** Clean, uncluttered layouts with purposeful whitespace
- **Modern Appeal:** Contemporary gradients and effects without being overly flashy