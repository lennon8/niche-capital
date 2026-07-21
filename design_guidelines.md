# Design Guidelines: Niche Capital Minimal Landing Page

## Design Approach
**Minimalist Splash Page** - This is intentionally sparse, focusing on brand presence and single-point contact. Drawing inspiration from venture capital firms like Sequoia and Benchmark that favor restrained, confident design over elaborate layouts.

## Layout System

**Single-Viewport Composition**
- Full viewport height (h-screen) with centered content
- Vertical and horizontal centering using flexbox
- Black background (#000000) as specified
- No additional sections or content areas

**Spacing Framework**
- Use Tailwind spacing units: 4, 8, 12, 16, 24
- Logo-to-link spacing: mb-8 or mb-12 for breathing room
- Container padding: p-8 for mobile edge protection

## Typography

**Contact Link Styling**
- Font: Inter or similar modern sans-serif via Google Fonts
- Size: text-lg (18px) for subtle prominence
- Weight: font-medium (500)
- Color: White (#FFFFFF) with 80% opacity for sophistication
- Hover state: Full opacity (100%) with subtle transition
- Letter spacing: tracking-wide for refined appearance
- Underline: None by default, add on hover for interactivity signal

## Component Specifications

**Logo Display**
- Centered positioning within viewport
- Responsive sizing:
  - Mobile: max-w-xs (288px)
  - Tablet: max-w-sm (384px)
  - Desktop: max-w-md (448px)
- Maintain aspect ratio with object-contain
- Add subtle anti-aliasing for crisp rendering

**Contact Link**
- Mailto link: `mailto:contact@niche-cap.com`
- Text: "Contact"
- Positioned directly below logo with consistent spacing
- Transition duration: 200ms for hover effect
- Cursor: pointer to indicate interactivity

## Responsive Behavior
- Maintain center alignment across all breakpoints
- Scale logo proportionally for mobile devices
- Ensure minimum 16px padding on smallest screens
- Contact link remains legible at all sizes

## Animation Strategy
**Minimal Motion**
- Subtle fade-in on page load (300ms) for logo and link
- Smooth hover transitions on contact link only
- No scroll animations or complex interactions

## Images
**Logo Asset**
- File: niche+transparent+PNG+dark-02-01_1765307659095.webp
- Placement: Vertical and horizontal center of viewport
- Treatment: Display as-is with no filters or overlays
- Background: Pure black (#000000) as specified

**No Hero Image** - This design uses the logo as the primary visual element against a solid black background.