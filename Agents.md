# Agents Setup Notes

## Project Overview
- Interactive Mandelbrot explorer centered on Misiurewicz points (`index.html`, `app.js`).
- Rendering handled client-side with an inline Web Worker embedded in `index.html`.
- Canvas defaults: high-DPI aware, capped at 960×720 logical pixels.

## Running the Explorer
- Open `index.html` in any modern browser, or serve locally with:
  ```bash
  python3 -m http.server
  ```
  then browse to `http://localhost:8000/`.
- No build step required; all logic is plain HTML/JS/CSS.

## Key Controls
- **Preset picker**: jumps to curated Misiurewicz parameters (14 new entries added).
- **Palette selector**: includes nebula, ember, aurora, plasma, monochrome, plus twilight, citrine, and verdant schemes.
- **Lock to selected point**: recenters the view every frame and disables panning.
- **Fast rendering mode** (`fastMode`): drops resolution to ~0.4× device ratio and caps iterations at 180 for ≥15 fps.
- **Live zoom**: enabled only when lock + fast mode are on; animates a continuous zoom via requestAnimationFrame.
- **Orbit trap highlight**: optional overlay (circle or lemniscate) with adjustable radius.
- **Max iterations slider/field**: upper bound; clamped automatically in fast mode.
- **Two-finger gesture (touch/pad)**: two-finger slide always zooms out around the current center; hold `⌘`/`Ctrl` while sliding to zoom in (movement distance is ignored).
- **Trackpad pinch (macOS)**: optional checkbox enables center-fixed pinch; pinch with `⌘`/`Ctrl` zooms in, otherwise zooms out.
- **Lock indicator**: when locked, a bright CSS dot marks the active Misiurewicz parameter at the canvas center (no render flicker).
- **Link animation**: select a destination preset and run the link to auto zoom-out, glide between points, and zoom back in (temporarily forces fast mode and unlocks the view).
- **6-point demo**: plays a predefined sequence linking six notable Misiurewicz points (auto-enables fast mode, reverts settings afterward).

### Demo sequence order
- `M_{2,1}` (c = -2)
- `M_{3,1}` branch tip (`M3_1_branch`)
- `M_{23,2}` Seahorse Valley spiral
- `M_{2,3}` necklace (`M2_3_necklace`)
- `M_{3,3}` flower (`M3_3_flower`)
- `M_{5,1}` whorl (`M5_1_whorl`)

Each step zooms in tightly on the current preset, zooms back out, glides to the next point, then zooms in again before continuing.

## Rendering Pipeline
- `app.js` schedules renders with back-pressure (one in-flight job, queued re-render if needed).
- Worker message payload includes `fastMode`, `maxIter`, and view parameters.
- Worker (`mandelbrot-worker-source` script in `index.html`) processes the canvas in row chunks (height scaled in fast mode) and uses cheap linear coloring when fast mode is active.
- Completion stats (`durationMs`, `pixels`, `avgNsPerPixel`) logged to console.

## Useful Constants (app.js)
- `BASE_RENDER_RATIO = min(devicePixelRatio, 0.85)`
- `FAST_RENDER_RATIO = min(BASE_RENDER_RATIO, 0.4)`
- `FAST_MAX_ITER = 180`
- `LIVE_ZOOM_STEP = 0.96`
- `FAST_MODE_NOTE = 'Fast mode active: resolution and iteration count are reduced for smoother live zoom.'`
- `LINK_ZOOM_OUT_MULTIPLIER = 25`, `LINK_ZOOM_OUT_DURATION = 600 ms`, `LINK_MOVE_DURATION = 900 ms`, `LINK_ZOOM_IN_DURATION = 700 ms`

## Generating Additional Presets
- Use `compute_misiurewicz.js` (Node.js script) to approximate (k, n) Misiurewicz roots:
  ```bash
  node compute_misiurewicz.js > roots.json
  ```
- Filter interesting coordinates, add to the `presets` array in `app.js` with metadata (pre-period, period, preferred iterations, span).

## Fast Mode Workflow
1. Select preset.
2. Enable “Lock to selected point”.
3. Toggle “Fast rendering mode”.
4. Click “Start Live Zoom” or use scroll to animate high-FPS zoom.
5. “Stop Live Zoom” or disable fast mode to return to high-detail rendering.
6. Use “Link Misiurewicz points” (with fast mode enabled) to animate between presets; the explorer manages zooming and restores lock/fast-mode settings afterwards.
7. “Play 6-point Demo” to watch a full zoom-out → travel → zoom-in pass across six prominent Misiurewicz points.
