# Manual Responsive & Cross-OS Pre-Release Checklist

Run this manual verification checklist before tagging any public release (`v0.1.0`, `v0.2.0`, etc.) to complement the automated Playwright device matrix, axe-core, and Lighthouse CI jobs.

## 1. Environments to Cover

- **Real Mobile & Tablet Devices (minimum 1 each):**
  - [ ] 1 real **iPhone** (Safari on iOS — portrait & landscape, verify notch/Dynamic Island safe areas and `dvh`)
  - [ ] 1 real **Android phone** (Chrome on Android — portrait & landscape, verify tap targets and PDF viewer download)
  - [ ] 1 real **Tablet** (iPad or Android tablet — portrait & landscape, verify `768px` / `1024px` transition)
- **Desktop OS Spot Checks:**
  - [ ] **macOS** (Chrome, Safari, Firefox)
  - [ ] **Windows** (Chrome / Edge, Firefox — verify system font legibility & scrollbar width causes no horizontal overflow)
  - [ ] **Linux** (Chromium / Firefox — verify system sans/mono fallback metrics and contrast)
- **Side-by-Side Dev Tools:**
  - [ ] Chrome DevTools Device Mode (`320`, `375`, `390`, `768`, `820`, `1024`, `1280`, `1440`, `1920`)
  - [ ] **Responsively App** side-by-side preview across mobile, tablet, and desktop simultaneously

## 2. Per-Page Verification Checks

Check `/`, `/proyectos`, `/proyectos/stockpulse`, `/sobre-mi`, and `/contacto` in **both Light (Latte) and Dark (Mocha)** modes:

- [ ] **No horizontal scroll** at any width from `320px` to `1920px` (portrait and landscape).
- [ ] **Sticky header** stays compact single-row on mobile, drawer opens/closes via tap and `Escape`, and anchor/skip jumps are not obscured behind the header.
- [ ] **200% zoom & large font test:** Set browser zoom to `200%` (and system font size to Large on mobile) — text wraps cleanly with zero clipped words or overlapping cards.
- [ ] **Touch ergonomics:** Every nav link, drawer item, CTA button, theme toggle, and footer link is comfortably tappable (`>= 44×44` CSS px) with no accidental mis-taps.
- [ ] **Keyboard-only pass:** Tab through the entire page — skip link appears on first `Tab`, focus ring is clearly visible on every interactive element, no keyboard traps.
- [ ] **User preferences:** Verify `prefers-reduced-motion: reduce` and high-contrast mode (`prefers-contrast: more`) render cleanly.
- [ ] **Assets & links:** Portrait WebP loads crisply without layout shift; `/cv.pdf` opens/downloads cleanly on iOS Safari and Android Chrome; external links open in a new tab.
