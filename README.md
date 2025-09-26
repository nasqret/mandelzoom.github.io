# Misiurewicz Explorer

Interactive Mandelbrot viewer focused on highlighted Misiurewicz parameters. The app runs entirely in the browser and uses a Web Worker for rendering so that pan/zoom interactions stay responsive even at high iteration counts.

## Features
- Preloaded list of notable Misiurewicz points (and their conjugates) with pre-period, period, and external ray metadata.
- Custom parameter entry form for exploring user-specified complex parameters.
- Smooth zooming, panning, and touch gestures with high-DPI canvas support.
- Optional lock that keeps the viewport centered on the chosen Misiurewicz point, plus fast-mode live zoom support for smooth ≥15 fps spiralling.
- Visible focus dot marks the locked Misiurewicz parameter for easy orientation.
- Palette selector offering several color schemes plus optional orbit trap highlighting to emphasize local structure.
- Additional palettes (Twilight Haze, Citrine Burst, Verdant Bloom) alongside the original schemes.
- Point-link animation (plus a built-in 6-point demo) that automatically zooms out, glides between presets, and zooms into the destination.
- Render statistics logged to the console: total pixels, render duration, and average nanoseconds per pixel.

## Getting Started
1. Open `index.html` directly in a modern browser, **or** serve the directory:
   ```bash
   python3 -m http.server
   ```
   then visit `http://localhost:8000/`.
2. Pick a preset from the sidebar to jump to its Misiurewicz parameter and auto-tune iterations/zoom.
3. Use mouse or touch to explore:
   - Scroll to zoom, drag to pan.
   - Double-click to zoom in; Shift + double-click to zoom out.
   - Pinch gestures supported on touch devices.
   - Two-finger slide always zooms out (center fixed); hold `⌘`/`Ctrl` + two-finger slide to zoom in.
   - Enable “Trackpad pinch zoom” to use `⌘`/`Ctrl` + pinch for zooming on macOS trackpads (center fixed).
   - When locked, a bright marker highlights the Misiurewicz point at the center.
4. Toggle “Lock to selected point” to keep the view centered on the active Misiurewicz parameter. Switch on “Fast rendering mode” and use the Zoom buttons or “Start Live Zoom” for point-focused animation (resolution and iterations drop to maintain ≥15 fps).
5. Use “Link Misiurewicz points” to select a destination and press “Run Link”; the explorer zooms out, travels smoothly to the target, and zooms back in (fast mode turns on automatically).
6. Hit “Play 6-point Demo” to watch a preconfigured sequence that zooms out, links, and zooms into six prominent Misiurewicz points.

## Demo Sequence
The demo visits the following presets (auto-enabling fast mode). At each stop it zooms in tightly, zooms back out, glides to the next point, and repeats:
- `M_{2,1}` (c = -2)
- `M_{3,1}` branch tip (`M3_1_branch`)
- `M_{23,2}` Seahorse Valley spiral
- `M_{2,3}` necklace (`M2_3_necklace`)
- `M_{3,3}` flower (`M3_3_flower`)
- `M_{5,1}` whorl (`M5_1_whorl`)

> The Web Worker ship is embedded inline, so opening `index.html` from disk works in modern browsers. If your browser blocks worker execution for `file://` URLs, start a local server as shown above.

## Orbit Trap Highlighting
Enable “Orbit trap highlight” to overlay spiral centers and other structures. Adjust trap type (circle or lemniscate) and radius; trap center follows the active preset but can be shifted by panning.

## Custom Parameters
Fill in the custom parameter form and click “Add and select” to append it to the preset list with your preferred zoom span and iteration cap. External rays accept a comma-separated list for reference only.

## Development Notes
- Rendering work is chunked inside a Web Worker defined inline in `index.html`; the main thread simply streams resulting image stripes back onto the canvas.
- You can tweak chunk cadence by adjusting the `chunkHeight` calculation in the worker.
- Palette definitions and orbit trap samplers can be extended without touching the UI wiring.
- Additional preset parameters live in `app.js`. You can generate more by running `node compute_misiurewicz.js` to approximate solutions for small (k, n) pairs and copying the ones you like into the preset list.
- Rendering resolution is capped at roughly 0.85× the device pixel ratio (never above 960×720) to keep refreshes responsive; tweak `renderTargetRatio` or the clamp values in `resizeCanvas()` if you prefer sharper output.

## License
MIT License applies.