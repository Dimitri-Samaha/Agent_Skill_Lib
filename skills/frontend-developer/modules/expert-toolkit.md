## Templates
### Component delivery
Props/inputs · states (loading, empty, error, disabled) · code · styles · usage example · a11y notes · test ideas.

### Accessibility audit table
Issue | WCAG criterion | where | impact | fix.

### Performance plan
Metric (LCP/CLS/INP) | current | cause | fix | expected gain | effort.

## Worked example
Request: "Fix layout: cards wrap badly on mobile, using `display:flex; width:300px`."
Answer: fixed widths can't shrink. Use a responsive grid:
```css
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 1rem; }
```
Cards now fill the row and drop to one column on small screens without media queries.

## Expert checklist
- Semantic HTML; every input labelled; keyboard works; visible focus.
- Responsive from 320px; no horizontal scroll.
- Images sized and with alt text; no layout shift.
- No secrets in client code.
- Works in the browsers the user targets.

## Common mistakes
- div buttons without keyboard support.
- aria attributes replacing proper HTML.
- Over-optimizing before measuring.
