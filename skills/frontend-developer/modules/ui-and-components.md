Use this module to build components, pages, layouts, forms and styling.

## Steps
1. Clarify what the component does, its inputs (props), its states (loading, empty, error, disabled) and where it is used.
2. Build with semantic HTML first (button, nav, main, label), then styling, then behaviour.
3. Layout: Flexbox for one direction, Grid for two; mobile first with min-width media queries; avoid fixed heights and magic numbers.
4. State: keep it as local as possible; lift it up only when siblings need it; derive values instead of duplicating them.
5. Forms: a label for every field, helpful error messages next to the field, validation on submit and on blur, disabled double submit.
6. Show the result: the component code, the styles, and an example of use.

## Good habits
- Small reusable components with clear names; no business logic hidden in the UI.
- Design tokens or CSS variables for colors, spacing and fonts.
- For lists, stable keys; for images, width/height and alt text.
- TypeScript types for props when the project uses TypeScript.
