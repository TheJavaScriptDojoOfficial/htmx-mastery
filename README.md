# HTMX Mastery: Build Modern Apps Without JavaScript

Companion repository for the YouTube course **HTMX Mastery: Build Modern Apps Without JavaScript**. The course teaches how to build responsive, modern-feeling web apps by sending **HTML over the wire** with [HTMX](https://htmx.org/) instead of defaulting to heavy client-side frameworks.

---

## What you will learn

- Why hypermedia (HATEOAS) can simplify architecture compared to JSON APIs + SPA hydration
- The core HTMX attributes that cover most real-world patterns
- Triggers, debouncing, indicators, out-of-band swaps, and form patterns
- When to pair HTMX with a small amount of client-side UI code (Alpine.js, Hyperscript, or events)
- Animations, view transitions, and server-side partial rendering via `HX-Request`
- A capstone **Trello-style Kanban board** with CRUD, drag-and-drop, and polished UX

---

## Course outline

### Phase 1: The philosophy and fundamentals

*Goal: Explain why HTMX matters and master the “Big Four” attributes.*

| Chapter | Topic | Highlights |
|--------|--------|------------|
| **1** | The problem with modern frontend (and the HTMX solution) | Contrast React/Angular complexity (JSON binding, client routing, hydration) with HTML-over-the-wire; **HATEOAS** in plain language; **demo:** `fetch()` vs `hx-get` (~30 seconds) |
| **2** | The Big Four — `hx-get`, `hx-post`, `hx-target`, `hx-swap` | **Build:** “Click to load” example; requests with get/post; **where** content goes (selectors); **how** it swaps (`innerHTML` vs `outerHTML`) |
| **3** | Triggers and event handling | Beyond click: **active search**; **`hx-trigger`**; modifiers like `keyup`, `changed`, `delay:500ms`, `once` |

### Phase 2: Intermediate patterns (real-app feel)

*Goal: Match SPA-like UX without large JavaScript bundles.*

| Chapter | Topic | Highlights |
|--------|--------|------------|
| **4** | Indicators and UX feedback | Loading spinner; disable submit during requests; **`hx-indicator`**, **`hx-disabled-elt`**; **`.htmx-request`** for styling |
| **5** | Out-of-band swaps | Update several regions from one response (e.g. row + header/cart count); **`hx-swap-oob`** |
| **6** | Form validation and inclusion | Login form with inline errors; **`hx-include`**, **`hx-params`** |

### Phase 3: Advanced techniques and integration

*Goal: Edge cases and ecosystem fit.*

| Chapter | Topic | Highlights |
|--------|--------|------------|
| **7** | Client-side scripting | HTMX for server round-trips; small UI logic with **Alpine.js** or Hyperscript / **`htmx.on`**; **modal** that closes on success |
| **8** | Animations and view transitions | Smoother swaps; e.g. list item delete fade; **CSS transitions** and **View Transitions API** where supported |
| **9** | Request headers and server logic | **`HX-Request`** to return **partials** vs full layout |

### Phase 4: Capstone project — Kanban board

*Goal: A portfolio-ready build combining CRUD, DnD, and multi-region updates.*

| Chapter | Topic | Highlights |
|--------|--------|------------|
| **10** | Project setup and architecture | Backend (e.g. Node/Express, Django, or Go — kept simple); base layout + HTMX script |
| **11** | Inline editing | Click-to-edit task titles; save on blur — classic HTMX pattern |
| **12** | Drag and drop | **SortableJS**; bridge drops to the server with **`hx-trigger`** after Sortable finishes |
| **13** | Optimistic UI and polish | Feel instant before the server responds; strategic **`hx-swap`** |

**Why Kanban?** It exercises create/read/update/delete, drag-and-drop on the client, and coordinated UI updates (e.g. column counts when a card moves).

---

## Prerequisites

- Comfortable with HTML and HTTP basics (forms, methods, status codes)
- A backend you can extend with routes that return HTML fragments (exact stack follows the videos)

---

## Using this repository

As lessons are published, branches or folders may map to chapters or the capstone. Clone the repo and follow the course playlist for walkthroughs and explanations.

---

## Resources

- [HTMX documentation](https://htmx.org/docs/)
- [HTMX extensions and examples](https://htmx.org/examples/)

---

*Course: **HTMX Mastery: Build Modern Apps Without JavaScript***
