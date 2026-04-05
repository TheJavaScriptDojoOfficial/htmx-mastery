# HTMX Chapter 03 - Triggers & Event Handling

This demo project shows how to use HTMX triggers for a better user experience.

## Features

- Traditional search that works only on Enter or button click
- Active search using:
  - `keyup`
  - `changed`
  - `delay:500ms`
- One-time trigger using `once`

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000

## Key HTMX example

```html
<input
  type="text"
  name="q"
  hx-get="/search"
  hx-trigger="keyup changed delay:500ms"
  hx-target="#htmxResults"
/>
```

## Tech used

- Node.js
- Express
- HTMX
- HTML/CSS/JavaScript
