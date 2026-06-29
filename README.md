# Shailesh Singh — Portfolio

A dark-themed, animated portfolio landing page built with React, TypeScript,
Tailwind CSS, Framer Motion, and Lucide React — adapted from a "3D Creator"
template brief into a full-stack developer portfolio using content from
Shailesh Singh's resume.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    FadeIn.tsx          # scroll/load fade-in wrapper (Framer Motion)
    Magnet.tsx           # mouse-following magnetic hover effect
    AnimatedText.tsx      # character-by-character scroll reveal
    ContactButton.tsx     # gradient pill CTA
    LiveProjectButton.tsx # ghost outline pill button
  sections/
    HeroSection.tsx       # full-screen intro, nav, portrait
    MarqueeSection.tsx    # scroll-driven dual tech-stack marquee
    AboutSection.tsx      # bio + decorative corner art
    ServicesSection.tsx   # 5 skill areas, white panel
    ProjectsSection.tsx   # sticky-stacking cards for 3 real projects
    ContactSection.tsx    # closing CTA + social links
  App.tsx
  index.css
```

## Personalization notes

This was generated from a generic "Jack — 3D Creator" template brief. Content
was swapped for Shailesh's real resume data:

- **Hero**: name + tagline updated to full-stack developer framing.
- **Marquee**: the original used 21 GIF preview images from an unrelated
  template site. Those were replaced with tech-stack tiles (React, Node,
  Claude API, etc.) tied to Shailesh's actual skills, keeping the same
  scroll-physics marquee mechanic.
- **About**: rewritten using resume bio details (B.Tech IT, 3 production
  apps). Decorative corner images kept as-is from the original asset set —
  swap these for your own art/icons if you'd like a less generic look.
- **Services → Skills**: reframed as 5 technical capability areas (full-stack
  dev, AI integration, API/auth, databases, deployment) instead of 3D/design
  services.
- **Projects**: the 3 sticky-stacking cards now show the real projects —
  Textile Mill ERP, FitAura, and Aylthra — with their real tech stacks and
  links where available (FitAura, Aylthra).
- **Contact**: added a closing section (not in the original brief, but the
  nav already linked to "Contact" with no destination) with email, GitHub,
  and LinkedIn from the resume.

## Things you'll want to swap before publishing

1. **Hero portrait image** — currently a stock Unsplash placeholder. Replace
   `src` in `HeroSection.tsx` with your own photo.
2. **Project screenshots** — currently stock Unsplash placeholders standing
   in for real product screenshots. Replace the `image1/2/3` URLs in
   `ProjectsSection.tsx` with actual screenshots of the Textile ERP, FitAura,
   and Aylthra.
3. **About section corner art** — currently points at the original template's
   hosted PNGs (moon/lego/3D icons). These will keep working since they're
   hosted externally, but consider replacing with your own assets for a
   fully original look.
4. Update the Coursera/AWS certification links if you want a Certifications
   section added — not included in this build since the brief didn't call
   for one, but easy to add as a 6th section.

## Dependencies

- react, react-dom ^18.3.1
- framer-motion ^12.38.0
- lucide-react ^0.344.0
- tailwindcss ^3.4.1
- vite, typescript
