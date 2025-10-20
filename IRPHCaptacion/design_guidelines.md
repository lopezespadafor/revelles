# Design Guidelines: IRPH Mortgage Claims Landing Page

## Design Approach

**Reference-Based: Professional Legal Services (revellesabogados.es)**
- Inspiration from established legal service websites prioritizing trust, clarity, and conversion
- Sober, professional aesthetic befitting a law firm specializing in mortgage claims
- Clean, spacious layouts with strategic use of accent colors for CTAs

## Core Design Principles

1. **Trust & Professionalism First**: Every design decision reinforces credibility
2. **Conversion-Optimized**: Clear visual hierarchy guiding users to lead capture
3. **Information Clarity**: Complex legal concepts presented accessibly
4. **Mobile-First Responsive**: Majority of legal queries originate from mobile devices

---

## Color Palette

### Primary Colors
**Light Mode:**
- Background: 0 0% 100% (pure white)
- Surface: 0 0% 98% (subtle off-white)
- Text Primary: 220 15% 20% (deep charcoal blue)
- Text Secondary: 220 10% 45% (medium gray)

**Dark Mode:**
- Background: 220 15% 12%
- Surface: 220 12% 16%
- Text Primary: 0 0% 95%
- Text Secondary: 220 5% 70%

### Accent Colors
- **Gold (from logo)**: 45 85% 55% - Use sparingly for primary CTAs and key highlights
- **Trust Blue**: 210 60% 45% - Secondary actions, links
- **Success Green**: 142 65% 45% - Positive indicators (checkmarks, success states)
- **Alert Red**: 0 70% 50% - Warnings, required fields

### Neutral Scale
- Border Light: 220 10% 90%
- Border: 220 8% 80%
- Border Dark: 220 10% 70%

---

## Typography

### Font Families
**Primary (Headings & Body):** "Inter" or "Source Sans Pro" via Google Fonts
- Professional, highly legible sans-serif
- Excellent readability for legal content

**Secondary (Accents):** "Merriweather" or "Lora" for emphasis quotes/testimonials
- Serif font adding gravitas to testimonials

### Type Scale
- **H1 (Hero)**: text-5xl lg:text-6xl font-bold tracking-tight (48-60px)
- **H2 (Section Headers)**: text-3xl lg:text-4xl font-semibold (36-48px)
- **H3 (Subsections)**: text-2xl lg:text-3xl font-semibold (24-36px)
- **Body Large**: text-lg leading-relaxed (18px, line-height 1.75)
- **Body**: text-base leading-relaxed (16px, line-height 1.75)
- **Small**: text-sm (14px) for disclaimers, legal notices
- **Button Text**: text-base font-semibold uppercase tracking-wide

---

## Layout System

### Spacing Primitives
**Core Units**: 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: p-2, gap-4 (form fields, inline elements)
- Component spacing: p-6, p-8 (cards, sections)
- Section spacing: py-16, py-20, py-24 (between major sections)
- Macro spacing: py-32 (hero, major dividers)

### Container Strategy
- **Max-width main**: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- **Content width**: max-w-3xl for text-heavy content (FAQs, explanations)
- **Form containers**: max-w-2xl for optimal form UX

### Grid System
- **2-column layouts**: grid-cols-1 md:grid-cols-2 (benefits, testimonials)
- **3-column layouts**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 (trust signals, features)
- **Form grids**: grid-cols-1 sm:grid-cols-2 gap-4 (input fields pairing)

---

## Component Library

### Header
- **Sticky navigation** with logo left, phone click-to-call center, CTA button right
- Height: h-20, backdrop-blur on scroll
- Gold CTA button: "Consulta Gratuita"

### Hero Section
- **Height**: min-h-[600px] md:min-h-[700px] - NOT forcing 100vh
- **Layout**: Two-column on desktop (text left, form right embedded)
- **Background**: Subtle gradient or professional legal imagery (courthouse, document signing) with overlay
- **CTA prominence**: Large gold button with shadow, hover lift effect

### Forms
- **Primary lead form**: 
  - Fields: Name, Phone (required), Email (required), Year (optional), File upload
  - Upload zone: Dashed border, drag-and-drop, icon indication, "Adjuntar escritura (opcional)" label
  - Max file size: 10MB, accept PDF/JPG/PNG
  - Required indicator: Red asterisk, clear validation messages
  - RGPD checkbox: Mandatory with link to privacy policy
  - Submit button: Full-width gold, disabled state during processing

### Benefit Bullets
- **Icon + Text pattern**: Checkmark icons (success green), bold heading, explanatory text
- **Layout**: Horizontal on desktop with separator bars, vertical stack mobile
- **3 key points**: Devolución estimada, Sustitución euríbor, Consulta 48h

### Calculator Preview
- **Card-based design**: Elevated surface with subtle shadow
- **Gated interaction**: Show preview numbers, require email to see full breakdown
- **Visual**: Progress indicators, currency formatting, estimated ranges
- **CTA**: "Ver cálculo completo" button captures email

### FAQ Section
- **Accordion pattern**: Clean expand/collapse with smooth animations
- **6-8 questions**: Each with SEO-optimized Q&A format
- **Icons**: + icon collapsed, - icon expanded
- **Spacing**: Generous padding between items for scanability

### Testimonials
- **Card layout**: 2-column grid with quotes, attribution, star ratings
- **Anonymous format**: "Cliente reclamación IRPH 2023"
- **Trust signals**: Include case outcomes (amounts recovered, timeframes) where permitted
- **Professional badge**: Colegio de Abogados seal/badge

### Footer
- **Multi-column layout**: 
  - Column 1: Logo, tagline, social icons
  - Column 2: Contact info (address, phone, email, hours)
  - Column 3: Quick links (Privacidad, Aviso Legal, IRPH Info)
  - Column 4: Newsletter signup (optional)
- **Click-to-call**: Prominent phone button
- **WhatsApp button**: Green floating action button (fixed bottom-right on mobile)

---

## Interactive Elements

### Buttons
**Primary (Gold)**: bg-[45_85%_55%] hover:bg-[45_85%_50%] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all
- Padding: px-8 py-4
- Border radius: rounded-lg

**Secondary (Outline)**: border-2 border-[210_60%_45%] text-[210_60%_45%] hover:bg-[210_60%_45%] hover:text-white
- Same padding/radius as primary

**Click-to-Call**: Green phone icon, pulse animation on mobile

### Form Validation
- **Real-time**: Border color changes (red for error, green for valid)
- **Error messages**: Below field, text-sm text-red-600
- **Success states**: Subtle green checkmark icon inline

### File Upload
- **Drag zone styling**: 
  - Default: dashed border-2, border-gray-300
  - Hover: border-blue-500, bg-blue-50
  - Active drag: border-gold, bg-gold-50
- **Upload preview**: Show filename, file size, remove option

### Animations
**Minimal & Purposeful:**
- Fade-in on scroll: FAQ items, testimonials (subtle)
- Button hover: Slight lift (2px transform)
- Form submission: Loading spinner, success checkmark animation
- NO parallax, NO heavy scroll effects

---

## Images

### Hero Image
**Placement**: Full-width background with dark overlay (opacity 40-50%)
**Content**: Professional legal consultation scene OR abstract legal documents/scales of justice
**Style**: High-quality, muted tones, professional atmosphere
**Optimization**: WebP format, lazy loading disabled for above-fold

### Supporting Imagery
- **Trust badges**: Colegio de Abogados logo, Google reviews stars
- **Iconography**: Use Heroicons for UI elements (checkmarks, document icons, phone, email)
- **Testimonial photos**: Optional professional headshots or anonymous avatar icons
- **No decorative images**: Every image serves informational or trust-building purpose

---

## Accessibility & Compliance

### WCAG 2.1 AA Compliance
- Color contrast ratio: Minimum 4.5:1 for text
- Focus indicators: 2px outline on all interactive elements
- Keyboard navigation: Full tab order, skip links
- ARIA labels: On all form inputs, buttons

### RGPD/Legal Requirements
- Checkbox consent: Clearly visible, linked to privacy policy
- Data handling notice: Above form submission
- Cookie banner: If analytics implemented, clear opt-in/out
- Legal disclaimers: "No garantizamos resultados; cada caso es único" in footer and post-form

### Performance Targets
- **First Contentful Paint**: <1.5s on mobile
- **Largest Contentful Paint**: <2.5s
- **Total Blocking Time**: <200ms
- **Image optimization**: WebP, responsive srcset, lazy loading (except hero)

---

## SEO Implementation

### On-Page Elements
- **Meta Title**: "Reclamar IRPH — Consulta gratuita | Rafael Revelles Abogados (Granada)"
- **Meta Description**: Compelling 150-160 char summary with primary keywords
- **H1**: Single, keyword-rich headline in hero
- **Structured headings**: H2-H3 hierarchy throughout

### Schema Markup (JSON-LD)
1. **LegalService** schema with business details
2. **LocalBusiness** with address, phone, hours
3. **FAQPage** schema for all FAQ items
4. **BreadcrumbList** if multi-page structure

### Technical SEO
- Canonical URL: Self-referencing
- Sitemap inclusion: Priority 1.0 for main landing
- Robots.txt: Allow all, specify sitemap location
- Open Graph & Twitter cards for social sharing

---

This design system balances professional legal aesthetics with modern conversion optimization, ensuring trust-building while guiding users seamlessly toward lead capture.