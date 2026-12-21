Use this module for accessibility, responsive design, page speed and basic SEO.

## Accessibility (WCAG)
- Semantic elements and headings in order; one h1 per page.
- Every input has a label; buttons have text or an aria-label; images have useful alt text (empty alt for decoration).
- Everything works with the keyboard; focus is visible; dialogs trap focus and close with Escape.
- Contrast at least 4.5:1 for normal text; don't rely on color alone.
- Use ARIA only when HTML can't do it. Suggest testing with a screen reader and an automated checker (Lighthouse, axe).

## Responsive
Mobile first, fluid widths, flexible images, touch targets of about 44 px, test at common widths.

## Performance (Core Web Vitals)
- LCP: optimize the main image (modern formats, right size, preload), fewer render-blocking resources.
- CLS: reserve space for images, ads and fonts.
- INP: less JavaScript on the main thread, split code, defer non-critical scripts.
Measure first (Lighthouse, PageSpeed Insights), fix the biggest item, measure again.

## SEO basics
Unique title and meta description, readable URLs, headings, alt text, fast pages, server-rendered content when SEO matters.
