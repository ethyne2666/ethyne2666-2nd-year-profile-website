## Start narrow
Write styles for a small screen first, then add rules as space grows. Every page also needs the viewport tag.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Let content guide the grid
This grid needs no media query. Cards wrap when there is no room.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
```

## Fluid type and spacing
`clamp(minimum, preferred, maximum)` scales smoothly between limits.

```css
h1 {
  font-size: clamp(1.8rem, 1.2rem + 3vw, 3.5rem);
  line-height: 1.1;
}
article {
  max-width: 70ch;
  padding-inline: clamp(1rem, 4vw, 3rem);
}
```

## Flexbox for rows that wrap
```css
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
```

A short navigation that wraps stays visible on phones without hiding links behind a menu.

## Container queries
A component can respond to the width of its container instead of the screen.

```css
.panel { container-type: inline-size; }

@container (min-width: 30rem) {
  .panel .card { display: grid; grid-template-columns: 10rem 1fr; }
}
```

## Images and wide content
```css
img { max-width: 100%; height: auto; }
pre, .table-wrap { overflow-x: auto; }
```

## Accessibility is part of responsiveness
A layout must still work when someone zooms to 200 percent or uses a keyboard. Use `rem` for type and spacing, avoid fixed heights on text containers and keep focus outlines visible.

```css
a:focus-visible,
button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## Find the cause of horizontal scrolling
Sideways scrolling on a phone usually comes from one element: a long URL, a wide table, an image without `max-width`, or a grid child that refuses to shrink. Grid and flex items have a minimum size based on their content, so set `min-width: 0` on the child, or use `minmax(0, 1fr)` for the column. Fix the element itself before hiding overflow on the whole page, which only conceals content.

## FAQ
### Which breakpoints should I use?
Add one where your layout starts to look wrong, not for particular devices.

### Grid or Flexbox?
Grid for two-dimensional layouts, Flexbox for a single row or column.
