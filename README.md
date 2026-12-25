<div align="center">
  <h1>HARBORLINE</h1>
  <p><strong>Maritime intelligence, reimagined.</strong></p>
  <p>A cinematic, scroll-driven interactive web experience for a conceptual maritime logistics platform.</p>
  <p>
    <a href="https://djordje3002.github.io/Harborline/">Live experience</a> ·
    <a href="#features">Features</a> ·
    <a href="#getting-started">Getting started</a> ·
    <a href="#architecture">Architecture</a>
  </p>
  <img alt="Harborline — container vessel at dusk" src="assets/ocean.jpg" width="100%">
</div>

## Overview

Harborline turns a complex maritime logistics story into an interactive digital experience. A cinematic scroll sequence leads visitors from the open ocean to a connected cargo terminal, then into an abstract digital twin. The project showcases motion design, responsive UI engineering, procedural canvas rendering, and interactive data visualization—without requiring a frontend framework or external runtime dependencies.

**This is a portfolio design concept.** The brand is fictional, the operational metrics are simulated, and the route visualization is illustrative rather than a navigation or tracking product.

## Features

| Feature | Implementation |
| --- | --- |
| Cinematic scroll experience | Sticky full-screen chapters, interpolated scene opacity, parallax, scroll progress and chapter navigation |
| Digital twin | Procedurally rendered isometric geometry, stacked shipping containers, moving cranes and animated cargo vehicles |
| Port simulation | Three camera presets, drag-to-orbit on desktop, pause/resume, simulated utilization and moves per hour |
| Global route explorer | Canvas-rendered globe, geographic outlines and selectable illustrative maritime corridors |
| Responsive user interface | Desktop and mobile layouts, mobile navigation, keyboard focus and a demo dialog |
| Motion accessibility | Reduced-motion preferences and accessible chapter and navigation controls |
| Local assets | Original generated maritime imagery and self-contained client-side functionality |

## The experience

### 01 — Open ocean

A cargo vessel crosses the horizon. Natural imagery, atmospheric color grading, pointer parallax and subtle operational overlays introduce the voyage.

![Cinematic maritime hero artwork](assets/ocean.jpg)

### 02 — Arrival at port

A scroll-controlled transition brings the visitor into a modern container terminal at blue hour.

![Container terminal artwork](assets/terminal.jpg)

### 03 — Digital intelligence

A procedural maritime scene turns physical infrastructure into a glowing digital representation, showing the transition from raw activity to operational visibility. Further down the experience, visitors can rotate the interactive terminal view, switch cameras and explore simulated routes.

## Technology stack

- **HTML5** — semantic page structure and controls
- **CSS3** — responsive layouts, sticky storytelling, glass styling, transitions and animations
- **JavaScript (ES6+)** — scroll interpolation, camera state, interactions and simulation logic
- **Canvas 2D** — custom projected 3D-style geometry and globe visualization
- **GitHub Pages** — static hosting

No frameworks, build tools, backend services, API keys, or external font/CDN dependencies.

## Architecture

```
Harborline/
├── index.html          # Page structure and semantic content
├── style.css           # Design system, motion and responsive styling
├── script.js           # Scroll engine, terminal model and globe
├── assets/
│   ├── ocean.jpg       # Original cinematic vessel artwork
│   └── terminal.jpg    # Original container terminal artwork
├── .nojekyll           # Serve static files directly on GitHub Pages
└── README.md           # Documentation
```

### Rendering and interaction

- The scroll engine maps the sticky voyage's scroll position to normalized scene progress and interpolates it each animation frame.
- The port renderer projects three-dimensional coordinates onto a 2D canvas, sorts cargo geometry, and animates cranes and vehicles.
- The port camera smoothly interpolates orientation and zoom between presets; pointer dragging adjusts its angle.
- The globe uses an orthographic projection to render latitude/longitude coordinates and highlight the selected shipping corridor.
- Rendering is limited to visible canvas regions to reduce unnecessary work.

## Getting started

Clone the repository:

```sh
git clone https://github.com/Djordje3002/Harborline.git
cd Harborline
```

Open `index.html` directly in a modern browser, or serve the directory locally:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Deploy on GitHub Pages

The website is static. Configure GitHub Pages to publish the `main` branch from the repository root. It does not require a build step, environment variables, or additional dependencies.

## Design notes

Harborline uses a deep marine palette, mint accents and restrained industrial graphics. The concept is intentionally distinct from the general maritime scrolling reference, with original branding, imagery, code, layout and interactive visualizations.

The provided visuals are generated artwork rather than photos of identified real operations. No external brand endorsements or operational performance claims are made.

## Limitations

- Shipping corridors, port metrics and cargo movements are illustrative; no live AIS, weather, or terminal integrations.
- The isometric terminal is a procedural visualization, not an engineering-grade digital twin.
- The globe uses simplified geographic outlines.
- Modern browser support is required for Canvas and dialog interactions.

---

Designed and developed as an interactive frontend portfolio project.
