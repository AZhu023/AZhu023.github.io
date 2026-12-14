# Tool Use in Capuchins — Interactive Website

An interactive educational website built around the **Capuchin Monkey point of view**, exploring how wild terrestrial capuchins choose effective stone hammers and flat anvils to crack open hard nuts.

## Files
- `index.html` — Page structure for the 3 sections:
  1. **Introduction Slideshow** (with interactive anatomy traits and auto-advance)
  2. **Crack the Nut (POV)** (interactive surface/anvil + hammer stone selection with capuchin thought-process boxes, Round 1 & Round 2)
  3. **Research & Sources** (quotes and MLA Works Cited)
- `styles.css` — Tactile paper-cutout / field-notebook visual theme and strike/crack animations.
- `script.js` — Slideshow controller and two-round capuchin tool-selection simulation.
- `assets/` — Illustrated slide graphics.

## Running Locally
You can open `index.html` directly in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customizing Graphics
- **Custom Cutout Images:** In `script.js`, `SURFACE_DATA` and `ROUND_TOOLS` use inline SVG cutouts so everything loads offline; you can replace any `svg` string with an `<img src="assets/your-cutout.png" alt="..." />` tag if you add your own cropped photos later.
