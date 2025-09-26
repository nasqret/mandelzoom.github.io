const presets = [
  {
    id: 'M2_1',
    label: 'M_{2,1}  (c = -2)',
    notation: 'M_{2,1}',
    c: { re: -2.0, im: 0.0 },
    preperiod: 2,
    period: 1,
    orbit: '{0, -2, 2, 2, …}',
    externalRays: ['1/2'],
    span: 0.9,
    preferredIterations: 400
  },
  {
    id: 'M2_2',
    label: 'M_{2,2}  (c = i)',
    notation: 'M_{2,2}',
    c: { re: 0.0, im: 1.0 },
    preperiod: 2,
    period: 2,
    orbit: '{0, i, i - 1, -i, …}',
    externalRays: ['1/6'],
    span: 0.6,
    preferredIterations: 700
  },
  {
    id: 'M3_1_branch',
    label: 'M_{3,1}  (tip of 1/3 limb)',
    notation: 'M_{3,1}',
    c: { re: -0.228155493653962, im: 1.115142508039937 },
    preperiod: 3,
    period: 1,
    orbit: 'Strictly preperiodic of length 3 → 1-cycle',
    externalRays: ['branch tip rays'],
    span: 0.18,
    preferredIterations: 900
  },
  {
    id: 'M3_1_branch_conj',
    label: 'M_{3,1}  (tip of 1/3 limb, conjugate)',
    notation: 'M_{3,1}',
    c: { re: -0.228155493653962, im: -1.115142508039937 },
    preperiod: 3,
    period: 1,
    orbit: 'Conjugate branch tip preperiod 3 → 1-cycle',
    externalRays: ['branch tip rays'],
    span: 0.18,
    preferredIterations: 900
  },
  {
    id: 'M3_1_main',
    label: 'M_{3,1}  (principal on main antenna)',
    notation: 'M_{3,1}',
    c: { re: -1.54368901269208, im: 0.0 },
    preperiod: 3,
    period: 1,
    orbit: '{0, -1.5436…, 0.3819…, 0.5276…, …}',
    externalRays: ['5/12', '7/12'],
    span: 0.3,
    preferredIterations: 650
  },
  {
    id: 'M4_1',
    label: 'M_{4,1}  (principal 1/3 limb)',
    notation: 'M_{4,1}',
    c: { re: -0.10109636384562, im: 0.95628651080914 },
    preperiod: 4,
    period: 1,
    orbit: 'Strictly preperiodic of length 4 → 1-cycle',
    externalRays: ['9/56', '11/56', '15/56'],
    span: 0.12,
    preferredIterations: 1100
  },
  {
    id: 'M4_1_conj',
    label: 'M_{4,1}  (principal 1/3 limb, conjugate)',
    notation: 'M_{4,1}',
    c: { re: -0.10109636384562, im: -0.95628651080914 },
    preperiod: 4,
    period: 1,
    orbit: 'Conjugate branch principal Misiurewicz',
    externalRays: ['9/56', '11/56', '15/56'],
    span: 0.12,
    preferredIterations: 1100
  },
  {
    id: 'M23_2',
    label: 'M_{23,2}  (Seahorse Valley spiral)',
    notation: 'M_{23,2}',
    c: { re: -0.77568377, im: 0.13646737 },
    preperiod: 23,
    period: 2,
    orbit: 'Preperiod 23 → period 2 spiral center',
    externalRays: ['8388611/25165824', '8388613/25165824'],
    span: 0.04,
    preferredIterations: 1800
  },
  {
    id: 'M23_2_conj',
    label: 'M_{23,2}  (Seahorse Valley spiral, conjugate)',
    notation: 'M_{23,2}',
    c: { re: -0.77568377, im: -0.13646737 },
    preperiod: 23,
    period: 2,
    orbit: 'Conjugate of Seahorse Valley spiral center',
    externalRays: ['8388611/25165824', '8388613/25165824'],
    span: 0.04,
    preferredIterations: 1800
  },
  {
    id: 'M1_2_real',
    label: 'M_{1,2}  (real root)',
    notation: 'M_{1,2}',
    c: { re: -1.000000069084198, im: 0 },
    preperiod: 1,
    period: 2,
    orbit: 'Critical orbit reaches a period-2 repeller after one step',
    externalRays: ['1/3', '2/3'],
    span: 0.55,
    preferredIterations: 520
  },
  {
    id: 'M2_3_necklace',
    label: 'M_{2,3}  (necklace)',
    notation: 'M_{2,3}',
    c: { re: 0.3950140520766946, im: 0.555624571005996 },
    preperiod: 2,
    period: 3,
    orbit: 'Preperiod 2 → period 3 node along a three-arm necklace',
    externalRays: [],
    span: 0.18,
    preferredIterations: 950
  },
  {
    id: 'M2_3_spire',
    label: 'M_{2,3}  (spire)',
    notation: 'M_{2,3}',
    c: { re: -0.15578849668712708, im: 1.1122171145960382 },
    preperiod: 2,
    period: 3,
    orbit: 'Preperiod 2 → period 3 spike on upper filaments',
    externalRays: [],
    span: 0.16,
    preferredIterations: 1100
  },
  {
    id: 'M2_3_anchor',
    label: 'M_{2,3}  (anchor)',
    notation: 'M_{2,3}',
    c: { re: -1.2392255553895675, im: 0.4126021816020035 },
    preperiod: 2,
    period: 3,
    orbit: 'Preperiod 2 → period 3 anchor on the main antenna',
    externalRays: [],
    span: 0.22,
    preferredIterations: 1000
  },
  {
    id: 'M3_2_valley',
    label: 'M_{3,2}  (valley)',
    notation: 'M_{3,2}',
    c: { re: 0.41964337760708054, im: 0.6062907292071994 },
    preperiod: 3,
    period: 2,
    orbit: 'Preperiod 3 → period 2 in Seahorse Valley',
    externalRays: [],
    span: 0.15,
    preferredIterations: 1125
  },
  {
    id: 'M3_2_real',
    label: 'M_{3,2}  (real cusp)',
    notation: 'M_{3,2}',
    c: { re: -1.8392867552141612, im: 0 },
    preperiod: 3,
    period: 2,
    orbit: 'Preperiod 3 → period 2 along the real axis antenna',
    externalRays: [],
    span: 0.45,
    preferredIterations: 680
  },
  {
    id: 'M3_3_trellis',
    label: 'M_{3,3}  (trellis)',
    notation: 'M_{3,3}',
    c: { re: -0.607031022616089, im: 0.6052513812789341 },
    preperiod: 3,
    period: 3,
    orbit: 'Preperiod 3 → period 3 woven trellis',
    externalRays: [],
    span: 0.12,
    preferredIterations: 1300
  },
  {
    id: 'M3_3_flower',
    label: 'M_{3,3}  (flower)',
    notation: 'M_{3,3}',
    c: { re: -0.007567415510078678, im: 1.030984699759986 },
    preperiod: 3,
    period: 3,
    orbit: 'Preperiod 3 → period 3 blooming petal',
    externalRays: [],
    span: 0.1,
    preferredIterations: 1400
  },
  {
    id: 'M3_3_anchor',
    label: 'M_{3,3}  (anchor)',
    notation: 'M_{3,3}',
    c: { re: -1.2836575751682051, im: 0.34772469142135 },
    preperiod: 3,
    period: 3,
    orbit: 'Preperiod 3 → period 3 anchor for the 1/3 limb',
    externalRays: [],
    span: 0.18,
    preferredIterations: 1180
  },
  {
    id: 'M4_2_tower',
    label: 'M_{4,2}  (tower)',
    notation: 'M_{4,2}',
    c: { re: -0.15248775721021457, im: 1.1034462393667825 },
    preperiod: 4,
    period: 2,
    orbit: 'Preperiod 4 → period 2 tower in fine filament region',
    externalRays: [],
    span: 0.09,
    preferredIterations: 1450
  },
  {
    id: 'M4_2_balcony',
    label: 'M_{4,2}  (balcony)',
    notation: 'M_{4,2}',
    c: { re: -0.5062944581958893, im: 0.683991968089373 },
    preperiod: 4,
    period: 2,
    orbit: 'Preperiod 4 → period 2 balcony next to elephant valley',
    externalRays: [],
    span: 0.11,
    preferredIterations: 1380
  },
  {
    id: 'M4_2_arc',
    label: 'M_{4,2}  (arc)',
    notation: 'M_{4,2}',
    c: { re: 0.47042602834520025, im: 0.34658833134002764 },
    preperiod: 4,
    period: 2,
    orbit: 'Preperiod 4 → period 2 in the rabbit limb arc',
    externalRays: [],
    span: 0.12,
    preferredIterations: 1220
  },
  {
    id: 'M5_1_whorl',
    label: 'M_{5,1}  (whorl)',
    notation: 'M_{5,1}',
    c: { re: -0.6367543465823898, im: 0.6850312970836774 },
    preperiod: 5,
    period: 1,
    orbit: 'Preperiod 5 → period 1 whorl with tight spirals',
    externalRays: [],
    span: 0.08,
    preferredIterations: 1550
  },
  {
    id: 'M5_1_petal',
    label: 'M_{5,1}  (petal)',
    notation: 'M_{5,1}',
    c: { re: -0.1758907059734618, im: 1.0866248318613787 },
    preperiod: 5,
    period: 1,
    orbit: 'Preperiod 5 → period 1 petal tip',
    externalRays: [],
    span: 0.07,
    preferredIterations: 1650
  }
];

const canvas = document.getElementById('fractalCanvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const canvasWrapper = canvas.parentElement;
const presetSelect = document.getElementById('preset');
const iterSlider = document.getElementById('iterations');
const iterNumber = document.getElementById('iterationsNumber');
const paletteSelect = document.getElementById('palette');
const orbitTrapToggle = document.getElementById('orbitTrapToggle');
const orbitControls = document.getElementById('orbitControls');
const orbitTrapType = document.getElementById('orbitTrapType');
const orbitTrapRadius = document.getElementById('orbitTrapRadius');
const orbitTrapRadiusDisplay = document.getElementById('orbitTrapRadiusDisplay');
const resetButton = document.getElementById('resetView');
const centerDisplay = document.getElementById('centerDisplay');
const spanDisplay = document.getElementById('spanDisplay');
const iterDisplay = document.getElementById('iterDisplay');
const notationDisplay = document.getElementById('notationDisplay');
const orbitDisplay = document.getElementById('orbitDisplay');
const raysDisplay = document.getElementById('raysDisplay');
const addCustomPreset = document.getElementById('addCustomPreset');
const customReal = document.getElementById('customReal');
const customImag = document.getElementById('customImag');
const customPreperiod = document.getElementById('customPreperiod');
const customPeriod = document.getElementById('customPeriod');
const customSpan = document.getElementById('customSpan');
const customIterations = document.getElementById('customIterations');
const customRays = document.getElementById('customRays');
const noteElement = document.querySelector('.note');
const lockPresetToggle = document.getElementById('lockPreset');
const zoomInButton = document.getElementById('zoomIn');
const zoomOutButton = document.getElementById('zoomOut');
const fastModeToggle = document.getElementById('fastMode');
const liveZoomToggle = document.getElementById('liveZoomToggle');
const trackpadPinchToggle = document.getElementById('trackpadPinch');
const linkTargetSelect = document.getElementById('linkTarget');
const runLinkButton = document.getElementById('runLink');
const runDemoButton = document.getElementById('runDemo');
const lockIndicator = document.getElementById('lockIndicator');
const defaultNoteText = noteElement ? noteElement.textContent : '';

function spawnWorkerFromInlineScript() {
  const sourceTag = document.getElementById('mandelbrot-worker-source');
  if (!sourceTag) {
    console.warn('Worker source script not found; rendering will not start.');
    return null;
  }
  try {
    const blob = new Blob([sourceTag.textContent], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    worker._objectUrl = url;
    return worker;
  } catch (error) {
    console.error('Failed to spawn Mandelbrot worker:', error);
    return null;
  }
}

let worker = null;
const deviceRatio = window.devicePixelRatio || 1;
const BASE_RENDER_RATIO = Math.min(deviceRatio, 0.85);
const FAST_RENDER_RATIO = Math.min(BASE_RENDER_RATIO, 0.4);
const MIN_SCALE = 1e-15;
const MAX_SCALE = 4;
const ZOOM_IN_FACTOR = 1.6;
const ZOOM_OUT_FACTOR = 1 / ZOOM_IN_FACTOR;
const FAST_MAX_ITER = 180;
const LIVE_ZOOM_STEP = 0.96;
const FAST_MODE_NOTE = 'Fast mode active: resolution and iteration count are reduced for smoother live zoom.';
const TOUCH_ZOOM_FACTOR = 1.04;
const LINK_ZOOM_OUT_MULTIPLIER = 25;
const LINK_ZOOM_OUT_DURATION = 600;
const LINK_MOVE_DURATION = 900;
const LINK_ZOOM_IN_DURATION = 700;
const FOCUS_ZOOM_DURATION = 600;

const state = {
  view: {
    centerX: -0.75,
    centerY: 0.0,
    scale: 3.5 / canvas.width
  },
  maxIter: parseInt(iterSlider.value, 10),
  palette: paletteSelect.value,
  orbitTrap: {
    enabled: false,
    type: orbitTrapType.value,
    radius: parseFloat(orbitTrapRadius.value),
    centerRe: -0.75,
    centerIm: 0.0
  },
  lockToPreset: false,
  fastMode: false,
  trackpadPinch: false,
  linkTargetId: null
};

let activePreset = null;
let isDragging = false;
let lastClientX = 0;
let lastClientY = 0;
let currentTaskId = 0;
let statusOverlayVisible = false;
let renderScheduled = false;
let renderInFlight = false;
let pendingRender = false;
let liveZoomActive = false;
let liveZoomHandle = null;
let lastLiveZoomTime = 0;
let linkAnimationHandle = null;
let linkAnimationState = null;
let demoQueue = null;
let demoRunning = false;

const demoSequenceIds = [
  'M2_1',
  'M3_1_branch',
  'M23_2',
  'M2_3_necklace',
  'M3_3_flower',
  'M5_1_whorl'
];

function attachWorkerListeners(activeWorker) {
  if (!activeWorker) {
    notifyWorkerUnavailable();
    return;
  }
  activeWorker.onmessage = (event) => {
    const { type, taskId } = event.data;
    if (taskId !== currentTaskId) {
      return;
    }
    if (type === 'chunk') {
      const { rowStart, rowCount, width, buffer } = event.data;
      const chunkData = new Uint8ClampedArray(buffer);
      const imageData = new ImageData(chunkData, width, rowCount);
      ctx.putImageData(imageData, 0, rowStart);
      if (statusOverlayVisible && rowStart + rowCount >= canvas.height) {
        statusOverlayVisible = false;
      }
    } else if (type === 'stats') {
      const { durationMs, pixels, avgNsPerPixel } = event.data;
      const pixelInfo = pixels ? `${pixels.toLocaleString()}px` : 'unknown px';
      const perfInfo = avgNsPerPixel ? `${avgNsPerPixel.toFixed(1)} ns/px` : '—';
      console.log(`Render ${taskId} done in ${durationMs.toFixed(2)} ms (${pixelInfo}, ${perfInfo}).`);
      statusOverlayVisible = false;
      updateLockIndicator();
      renderInFlight = false;
      if (pendingRender) {
        pendingRender = false;
        scheduleRender();
      }
    }
  };

  activeWorker.onerror = (error) => {
    console.error('Worker error:', error.message);
    cleanupWorker();
    notifyWorkerUnavailable();
    renderInFlight = false;
    pendingRender = false;
  };
}

function ensureWorker() {
  if (worker) {
    return true;
  }
  worker = spawnWorkerFromInlineScript();
  if (!worker) {
    return false;
  }
  workerUnavailableShown = false;
  attachWorkerListeners(worker);
  return true;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function currentRenderRatio() {
  return state.fastMode ? FAST_RENDER_RATIO : BASE_RENDER_RATIO;
}

function populatePresetSelect() {
  presetSelect.innerHTML = '';
  presets.forEach((preset) => {
    const option = document.createElement('option');
    option.value = preset.id;
    option.textContent = preset.label;
    presetSelect.append(option);
  });
  refreshLinkOptions();
}

function refreshLinkOptions() {
  if (!linkTargetSelect) return;
  const previous = state.linkTargetId;
  linkTargetSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select target';
  linkTargetSelect.append(placeholder);
  presets.forEach((preset) => {
    if (activePreset && preset.id === activePreset.id) {
      return;
    }
    const option = document.createElement('option');
    option.value = preset.id;
    option.textContent = preset.label;
    linkTargetSelect.append(option);
  });

  if (previous && (!activePreset || previous !== activePreset.id)) {
    const option = Array.from(linkTargetSelect.options).find((opt) => opt.value === previous);
    if (option) {
      linkTargetSelect.value = previous;
    } else {
      state.linkTargetId = null;
      linkTargetSelect.value = '';
    }
  } else {
    state.linkTargetId = null;
    linkTargetSelect.value = '';
  }

  if (linkAnimationState || demoRunning) {
    linkTargetSelect.disabled = true;
    runLinkButton.disabled = true;
  } else {
    linkTargetSelect.disabled = false;
    runLinkButton.disabled = !(state.linkTargetId && activePreset);
  }
}

function setOrbitTrapCenterFromPreset(preset) {
  if (!preset) return;
  state.orbitTrap.centerRe = preset.c.re;
  state.orbitTrap.centerIm = preset.c.im;
}

function enforcePresetCenter() {
  if (!activePreset) return;
  state.view.centerX = activePreset.c.re;
  state.view.centerY = activePreset.c.im;
}

function clampScale() {
  state.view.scale = clamp(state.view.scale, MIN_SCALE, MAX_SCALE);
}

function applyPreset(preset, reCenter = true) {
  stopLiveZoom();
  stopLinkAnimation(true, false);
  activePreset = preset;
  if (reCenter) {
    state.view.centerX = preset.c.re;
    state.view.centerY = preset.c.im;
  }
  const span = preset.span || state.view.scale * canvas.width;
  state.view.scale = span / canvas.width;
  clampScale();
  if (preset.preferredIterations) {
    state.maxIter = clamp(preset.preferredIterations, 50, 5000);
    iterSlider.value = state.maxIter;
    iterNumber.value = state.maxIter;
  }
  setOrbitTrapCenterFromPreset(preset);
  if (state.lockToPreset) {
    enforcePresetCenter();
  }
  refreshLinkOptions();
  scheduleRender();
  updateLiveZoomControls();
  updateLockIndicator();
}

function updateInfoPanels() {
  centerDisplay.textContent = `${state.view.centerX.toFixed(6)}, ${state.view.centerY.toFixed(6)}`;
  spanDisplay.textContent = `${(state.view.scale * canvas.width).toExponential(2)}`;
  const effectiveIterations = state.fastMode ? Math.min(state.maxIter, FAST_MAX_ITER) : state.maxIter;
  iterDisplay.textContent = `${effectiveIterations}`;
  if (activePreset) {
    notationDisplay.textContent = `${activePreset.notation} (pre-period ${activePreset.preperiod}, period ${activePreset.period})`;
    orbitDisplay.textContent = activePreset.orbit;
    raysDisplay.textContent = activePreset.externalRays.join(', ') || '—';
  } else {
    notationDisplay.textContent = 'Custom parameter';
    orbitDisplay.textContent = 'User defined';
    raysDisplay.textContent = '—';
  }
}

function screenToComplex(x, y) {
  const width = canvas.width;
  const height = canvas.height;
  return {
    re: state.view.centerX + (x - width / 2) * state.view.scale,
    im: state.view.centerY + (y - height / 2) * state.view.scale
  };
}

function scheduleRender() {
  if (renderInFlight) {
    pendingRender = true;
    return;
  }
  if (renderScheduled) {
    return;
  }
  renderScheduled = true;
  requestAnimationFrame(() => {
    renderScheduled = false;
    if (renderInFlight) {
      pendingRender = true;
      return;
    }
    currentTaskId += 1;
    const taskId = currentTaskId;
    if (state.lockToPreset && activePreset) {
      enforcePresetCenter();
    }
    clampScale();
    if (!ensureWorker()) {
      notifyWorkerUnavailable();
      updateInfoPanels();
      pendingRender = false;
      return;
    }
    updateLockIndicator();
    if (noteElement) {
      noteElement.textContent = state.fastMode ? FAST_MODE_NOTE : defaultNoteText;
    }
    if (!state.fastMode) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawStatusOverlay('Rendering…');
    } else {
      statusOverlayVisible = false;
    }
    const effectiveIterations = state.fastMode ? Math.min(state.maxIter, FAST_MAX_ITER) : state.maxIter;
    renderInFlight = true;
    pendingRender = false;
    worker.postMessage({
      cmd: 'render',
      taskId,
      width: canvas.width,
      height: canvas.height,
      centerX: state.view.centerX,
      centerY: state.view.centerY,
      scale: state.view.scale,
      maxIter: effectiveIterations,
      fastMode: state.fastMode,
      palette: state.palette,
      orbitTrap: {
        enabled: state.orbitTrap.enabled,
        type: state.orbitTrap.type,
        radius: state.orbitTrap.radius,
        centerRe: state.orbitTrap.centerRe,
        centerIm: state.orbitTrap.centerIm
      }
    });
    updateInfoPanels();
  });
}

let workerUnavailableShown = false;

function notifyWorkerUnavailable() {
  if (workerUnavailableShown) return;
  workerUnavailableShown = true;
  const message = 'Rendering worker could not start. If you opened this file directly, run a local server (e.g. `python3 -m http.server`) and reload.';
  console.error(message);
  if (noteElement) {
    noteElement.textContent = `${message} Scroll and pan controls are disabled until rendering resumes.`;
  }
  drawStatusOverlay('Rendering unavailable. See console for details.');
}

function cleanupWorker() {
  if (!worker) return;
  try {
    worker.terminate();
  } catch (_) {
    // ignore terminate errors
  }
  if (worker._objectUrl) {
    URL.revokeObjectURL(worker._objectUrl);
  }
  worker = null;
  renderInFlight = false;
  pendingRender = false;
}

window.addEventListener('beforeunload', cleanupWorker);

function resizeCanvas() {
  const parent = canvas.parentElement;
  const { width: cssWidth, height: cssHeight } = parent.getBoundingClientRect();
  const measuredWidth = Math.floor(cssWidth) || 720;
  const measuredHeight = Math.floor(cssHeight) || Math.floor(measuredWidth * 0.75);
  const targetWidth = clamp(measuredWidth, 360, 960);
  const targetHeight = clamp(measuredHeight, 320, 720);
  const ratio = currentRenderRatio();
  const internalWidth = Math.max(2, Math.floor(targetWidth * ratio));
  const internalHeight = Math.max(2, Math.floor(targetHeight * ratio));

  if (canvas.width === internalWidth && canvas.height === internalHeight) {
    return;
  }

  const oldWidth = canvas.width || 1;
  const span = state.view.scale * oldWidth;
  canvas.width = internalWidth;
  canvas.height = internalHeight;
  canvas.style.width = `${targetWidth}px`;
  canvas.style.height = `${targetHeight}px`;
  state.view.scale = span / Math.max(canvas.width, 1);
  if (activePreset) {
    scheduleRender();
  }
  updateLockIndicator();
}

function drawStatusOverlay(message) {
  if (!message) {
    statusOverlayVisible = false;
    return;
  }
  if (state.fastMode && message === 'Rendering…') {
    statusOverlayVisible = false;
    return;
  }
  ctx.save();
  ctx.fillStyle = '#120818';
  ctx.globalAlpha = 0.85;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#f5d7ff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `${Math.max(16, canvas.width * 0.028)}px/1.4 system-ui, sans-serif`;
  ctx.fillText(message, canvas.width / 2, canvas.height / 2);
  ctx.restore();
  statusOverlayVisible = true;
}

function updateLockIndicator() {
  if (!lockIndicator) return;
  if (state.lockToPreset) {
    positionLockIndicator();
    lockIndicator.classList.add('visible');
  } else {
    lockIndicator.classList.remove('visible');
  }
}

function positionLockIndicator() {
  if (!lockIndicator || !canvasWrapper) return;
  const canvasRect = canvas.getBoundingClientRect();
  const wrapperRect = canvasWrapper.getBoundingClientRect();
  const top = canvasRect.top - wrapperRect.top + canvasRect.height / 2;
  const left = canvasRect.left - wrapperRect.left + canvasRect.width / 2;
  lockIndicator.style.top = `${top}px`;
  lockIndicator.style.left = `${left}px`;
}

presetSelect.addEventListener('change', (event) => {
  const selected = presets.find((preset) => preset.id === event.target.value);
  if (selected) {
    applyPreset(selected);
  }
});

iterSlider.addEventListener('input', () => {
  state.maxIter = parseInt(iterSlider.value, 10);
  iterNumber.value = state.maxIter;
  scheduleRender();
});

iterNumber.addEventListener('input', () => {
  const value = clamp(parseInt(iterNumber.value, 10) || state.maxIter, 50, 5000);
  state.maxIter = value;
  iterSlider.value = value;
  iterNumber.value = value;
  scheduleRender();
});

paletteSelect.addEventListener('change', () => {
  state.palette = paletteSelect.value;
  scheduleRender();
});

orbitTrapToggle.addEventListener('change', () => {
  state.orbitTrap.enabled = orbitTrapToggle.checked;
  orbitControls.hidden = !state.orbitTrap.enabled;
  if (state.orbitTrap.enabled && activePreset) {
    setOrbitTrapCenterFromPreset(activePreset);
  }
  scheduleRender();
});

orbitTrapType.addEventListener('change', () => {
  state.orbitTrap.type = orbitTrapType.value;
  if (state.orbitTrap.enabled) {
    scheduleRender();
  }
});

orbitTrapRadius.addEventListener('input', () => {
  const radiusValue = parseFloat(orbitTrapRadius.value);
  state.orbitTrap.radius = radiusValue;
  orbitTrapRadiusDisplay.textContent = radiusValue.toFixed(2);
  if (state.orbitTrap.enabled) {
    scheduleRender();
  }
});

resetButton.addEventListener('click', () => {
  if (activePreset) {
    applyPreset(activePreset);
  }
});

addCustomPreset.addEventListener('click', () => {
  const re = Number.parseFloat(customReal.value);
  const im = Number.parseFloat(customImag.value);
  if (!Number.isFinite(re) || !Number.isFinite(im)) {
    window.alert('Please enter valid real and imaginary parts.');
    return;
  }
  const pre = Math.max(1, Math.round(Number.parseFloat(customPreperiod.value) || 1));
  const per = Math.max(1, Math.round(Number.parseFloat(customPeriod.value) || 1));
  const span = clamp(Number.parseFloat(customSpan.value) || state.view.scale * canvas.width, 0.001, 10);
  const iterations = clamp(Math.round(Number.parseFloat(customIterations.value) || state.maxIter), 50, 5000);
  const rays = customRays.value
    .split(',')
    .map((ray) => ray.trim())
    .filter(Boolean);

  const id = `custom-${Date.now()}`;
  const label = `Custom (${re.toFixed(5)}${im >= 0 ? ' + ' : ' - '}${Math.abs(im).toFixed(5)}i)`;
  const preset = {
    id,
    label,
    notation: 'Custom',
    c: { re, im },
    preperiod: pre,
    period: per,
    orbit: 'User supplied parameter',
    externalRays: rays,
    span,
    preferredIterations: iterations,
    isCustom: true
  };

  presets.push(preset);
  const option = document.createElement('option');
  option.value = preset.id;
  option.textContent = preset.label;
  presetSelect.append(option);
  presetSelect.value = preset.id;
  state.maxIter = iterations;
  iterSlider.value = iterations;
  iterNumber.value = iterations;
  refreshLinkOptions();
  applyPreset(preset);
});

canvas.addEventListener('mousedown', (event) => {
  if (state.lockToPreset) {
    event.preventDefault();
    return;
  }
  isDragging = true;
  lastClientX = event.clientX;
  lastClientY = event.clientY;
  event.preventDefault();
});

window.addEventListener('mousemove', (event) => {
  if (!isDragging || state.lockToPreset) return;
  const dx = event.clientX - lastClientX;
  const dy = event.clientY - lastClientY;
  lastClientX = event.clientX;
  lastClientY = event.clientY;
  state.view.centerX -= dx * state.view.scale;
  state.view.centerY -= dy * state.view.scale;
  scheduleRender();
});

window.addEventListener('mouseup', () => {
  isDragging = false;
});

canvas.addEventListener('wheel', (event) => {
  event.preventDefault();
  const isTrackpadPinch = state.trackpadPinch && event.ctrlKey;
  if (isTrackpadPinch) {
    const pinchFactor = Math.exp(event.deltaY * -0.004);
    state.view.scale /= pinchFactor;
    clampScale();
    if (state.lockToPreset) {
      enforcePresetCenter();
    }
    scheduleRender();
    return;
  }
  const zoomFactor = Math.exp(event.deltaY * -0.0015);
  state.view.scale /= zoomFactor;
  clampScale();
  if (state.lockToPreset) {
    enforcePresetCenter();
  }
  scheduleRender();
}, { passive: false });

canvas.addEventListener('dblclick', (event) => {
  if (state.lockToPreset) {
    const zoomFactor = event.shiftKey ? 0.6 : 1.65;
    state.view.scale /= zoomFactor;
    clampScale();
    enforcePresetCenter();
    scheduleRender();
    return;
  }
  const zoomFactor = event.shiftKey ? 0.6 : 1.65;
  state.view.scale /= zoomFactor;
  clampScale();
  scheduleRender();
});

canvas.addEventListener('touchstart', (event) => {
  if (state.lockToPreset && event.touches.length === 1) {
    event.preventDefault();
    return;
  }
  canvas._pinchDistance = null;
  if (event.touches.length === 1) {
    const touch = event.touches[0];
    isDragging = true;
    lastClientX = touch.clientX;
    lastClientY = touch.clientY;
  }
  event.preventDefault();
}, { passive: false });

canvas.addEventListener('touchmove', (event) => {
  if (event.touches.length === 1 && isDragging && !state.lockToPreset) {
    const touch = event.touches[0];
    const dx = touch.clientX - lastClientX;
    const dy = touch.clientY - lastClientY;
    lastClientX = touch.clientX;
    lastClientY = touch.clientY;
    state.view.centerX -= dx * state.view.scale;
    state.view.centerY -= dy * state.view.scale;
    scheduleRender();
  } else if (event.touches.length === 2) {
    const zoomInGesture = event.metaKey || event.ctrlKey;
    const factor = zoomInGesture ? 1 / TOUCH_ZOOM_FACTOR : TOUCH_ZOOM_FACTOR;
    state.view.scale *= factor;
    clampScale();
    if (state.lockToPreset) {
      enforcePresetCenter();
    }
    scheduleRender();
  }
  event.preventDefault();
}, { passive: false });

canvas.addEventListener('touchend', (event) => {
  canvas._pinchDistance = null;
  if (!event.touches || event.touches.length === 0) {
    isDragging = false;
  }
});

window.addEventListener('resize', () => {
  resizeCanvas();
});

orbitControls.hidden = !state.orbitTrap.enabled;
orbitTrapRadiusDisplay.textContent = state.orbitTrap.radius.toFixed(2);
populatePresetSelect();

resizeCanvas();

if (presets.length > 0) {
  presetSelect.value = presets[0].id;
  applyPreset(presets[0]);
} else {
  scheduleRender();
}

fastModeToggle.checked = state.fastMode;
trackpadPinchToggle.checked = state.trackpadPinch;
updateLiveZoomControls();
updateLockIndicator();

lockPresetToggle.addEventListener('change', () => {
  stopLinkAnimation(true);
  state.lockToPreset = lockPresetToggle.checked;
  updateLiveZoomControls();
  updateLockIndicator();
  isDragging = false;
  if (state.lockToPreset) {
    enforcePresetCenter();
    scheduleRender();
  } else {
    scheduleRender();
  }
});

function applyZoomFactor(factor) {
  if (!Number.isFinite(factor) || factor <= 0) return;
  state.view.scale /= factor;
  clampScale();
  if (state.lockToPreset) {
    enforcePresetCenter();
  }
  refreshLinkOptions();
  scheduleRender();
}

zoomInButton.addEventListener('click', () => {
  if (!state.lockToPreset) return;
  applyZoomFactor(ZOOM_IN_FACTOR);
});

zoomOutButton.addEventListener('click', () => {
  if (!state.lockToPreset) return;
  applyZoomFactor(ZOOM_OUT_FACTOR);
});

function updateLiveZoomControls() {
  const locked = state.lockToPreset;
  zoomInButton.disabled = !locked;
  zoomOutButton.disabled = !locked;
  const allowLive = locked && state.fastMode;
  liveZoomToggle.disabled = !allowLive;
  if (!allowLive) {
    stopLiveZoom();
    liveZoomToggle.textContent = 'Start Live Zoom';
  } else if (!liveZoomActive) {
    liveZoomToggle.textContent = 'Start Live Zoom';
  }
}

fastModeToggle.addEventListener('change', () => {
  stopLinkAnimation(true);
  state.fastMode = fastModeToggle.checked;
  if (noteElement) {
    noteElement.textContent = state.fastMode ? FAST_MODE_NOTE : defaultNoteText;
  }
  updateLiveZoomControls();
  resizeCanvas();
  scheduleRender();
});

trackpadPinchToggle.addEventListener('change', () => {
  stopLinkAnimation(true);
  state.trackpadPinch = trackpadPinchToggle.checked;
});

linkTargetSelect.addEventListener('change', () => {
  if (linkAnimationState) return;
  const value = linkTargetSelect.value;
  if (!value || (activePreset && value === activePreset.id)) {
    state.linkTargetId = null;
    linkTargetSelect.value = '';
  } else {
    state.linkTargetId = value;
  }
  runLinkButton.disabled = !(state.linkTargetId && activePreset);
  refreshLinkOptions();
});

runLinkButton.addEventListener('click', () => {
  if (!state.linkTargetId || !activePreset || linkAnimationState) return;
  startLinkAnimation(state.linkTargetId);
});

function startLiveZoom() {
  if (liveZoomActive || !state.lockToPreset || !state.fastMode) return;
  liveZoomActive = true;
  liveZoomToggle.textContent = 'Stop Live Zoom';
  lastLiveZoomTime = 0;
  liveZoomHandle = requestAnimationFrame(liveZoomLoop);
}

function stopLiveZoom() {
  if (!liveZoomActive) return;
  liveZoomActive = false;
  liveZoomToggle.textContent = 'Start Live Zoom';
  lastLiveZoomTime = 0;
  if (liveZoomHandle) {
    cancelAnimationFrame(liveZoomHandle);
    liveZoomHandle = null;
  }
}

function liveZoomLoop(timestamp) {
  if (!liveZoomActive) return;
  if (!state.fastMode || !state.lockToPreset) {
    stopLiveZoom();
    return;
  }
  if (!lastLiveZoomTime) {
    lastLiveZoomTime = timestamp;
  }
  const delta = Math.max(1, timestamp - lastLiveZoomTime);
  lastLiveZoomTime = timestamp;
  const frameScale = Math.pow(LIVE_ZOOM_STEP, delta / 16.67);
  state.view.scale *= frameScale;
  clampScale();
  if (state.lockToPreset) {
    enforcePresetCenter();
  }
  scheduleRender();
  liveZoomHandle = requestAnimationFrame(liveZoomLoop);
}

liveZoomToggle.addEventListener('click', () => {
  if (!state.lockToPreset || !state.fastMode) return;
  if (liveZoomActive) {
    stopLiveZoom();
  } else {
    startLiveZoom();
  }
});

if (runDemoButton) {
  runDemoButton.addEventListener('click', () => {
    if (demoRunning) {
      stopLinkAnimation(true);
      resetDemoState();
      return;
    }
    startDemoSequence();
  });
}

function resetDemoState() {
  demoQueue = null;
  if (runDemoButton) {
    runDemoButton.disabled = false;
    runDemoButton.textContent = 'Play 6-point Demo';
  }
  demoRunning = false;
  if (!linkAnimationState) {
    refreshLinkOptions();
  }
}

function startDemoSequence() {
  const sequence = demoSequenceIds
    .map((id) => presets.find((preset) => preset.id === id))
    .filter(Boolean);
  if (sequence.length === 0) {
    return;
  }

  stopLiveZoom();
  stopLinkAnimation(true, false);

  demoRunning = true;
  if (runDemoButton) {
    runDemoButton.disabled = false;
    runDemoButton.textContent = 'Stop Demo';
  }

  const firstPreset = sequence[0];
  demoQueue = sequence.slice(1).map((preset) => preset.id);

  if (!activePreset || activePreset.id !== firstPreset.id) {
    presetSelect.value = firstPreset.id;
    applyPreset(firstPreset);
  }

  state.linkTargetId = null;
  if (linkTargetSelect) {
    linkTargetSelect.value = '';
    linkTargetSelect.disabled = true;
  }
  if (runLinkButton) {
    runLinkButton.disabled = true;
  }
  refreshLinkOptions();

  if (!state.lockToPreset) {
    state.lockToPreset = true;
    lockPresetToggle.checked = true;
  }
  enforcePresetCenter();
  if (!state.fastMode) {
    state.fastMode = true;
    fastModeToggle.checked = true;
    if (noteElement) noteElement.textContent = FAST_MODE_NOTE;
    resizeCanvas();
  }
  updateLiveZoomControls();
  updateLockIndicator();

  const focusScale = clamp(state.view.scale * 0.2, MIN_SCALE, state.view.scale);
  startFocusAnimation(focusScale, {
    keepFast: true,
    keepLock: true,
    onDone: () => {
      if (demoQueue.length === 0) {
        setTimeout(() => {
          resetDemoState();
        }, 400);
      } else {
        setTimeout(() => {
          startNextDemoLink();
        }, 350);
      }
    }
  });
}

function startNextDemoLink() {
  if (!demoRunning || !demoQueue || demoQueue.length === 0) {
    resetDemoState();
    return;
  }
  const nextId = demoQueue.shift();
  startLinkAnimation(nextId);
}

function stopLinkAnimation(restore = true, cancelDemo = true) {
  if (linkAnimationHandle) {
    cancelAnimationFrame(linkAnimationHandle);
    linkAnimationHandle = null;
  }
  if (restore && linkAnimationState) {
    const { restoreFast, restoreLock } = linkAnimationState;
    if (!restoreFast && state.fastMode) {
      state.fastMode = false;
      fastModeToggle.checked = false;
      if (noteElement) noteElement.textContent = defaultNoteText;
      resizeCanvas();
    }
    if (restoreLock && !state.lockToPreset) {
      state.lockToPreset = true;
      lockPresetToggle.checked = true;
    }
    updateLiveZoomControls();
    if (state.lockToPreset) {
      enforcePresetCenter();
    }
    scheduleRender();
  }
  linkAnimationState = null;
  if (linkTargetSelect) {
    linkTargetSelect.disabled = false;
    runLinkButton.disabled = !(state.linkTargetId && activePreset);
  }
  updateLockIndicator();
  if (cancelDemo) {
    resetDemoState();
  }
}

function startLinkAnimation(targetId) {
  const targetPreset = presets.find((preset) => preset.id === targetId);
  if (!activePreset || !targetPreset || targetPreset.id === activePreset.id) {
    return;
  }
  state.linkTargetId = targetId;
  stopLiveZoom();
  stopLinkAnimation(true, false);

  const restoreLock = state.lockToPreset;
  const restoreFast = state.fastMode;

  if (restoreLock) {
    state.lockToPreset = false;
    lockPresetToggle.checked = false;
  }
  updateLiveZoomControls();
  updateLockIndicator();
  updateLockIndicator();

  if (!state.fastMode) {
    state.fastMode = true;
    fastModeToggle.checked = true;
    if (noteElement) noteElement.textContent = FAST_MODE_NOTE;
    resizeCanvas();
  }
  updateLiveZoomControls();
  updateLockIndicator();

  const zoomOutScale = clamp(Math.min(MAX_SCALE * 0.95, state.view.scale * LINK_ZOOM_OUT_MULTIPLIER), state.view.scale * 1.2, MAX_SCALE * 0.95);
  const targetScale = clamp((targetPreset.span || 3.5) / canvas.width, MIN_SCALE, MAX_SCALE);

  linkAnimationState = {
    mode: 'link',
    phase: 'zoomOut',
    startScale: state.view.scale,
    zoomOutScale,
    targetScale,
    startCenter: { x: state.view.centerX, y: state.view.centerY },
    targetCenter: { x: targetPreset.c.re, y: targetPreset.c.im },
    targetPreset,
    restoreLock,
    restoreFast,
    startTime: null
  };

  if (linkTargetSelect) {
    linkTargetSelect.value = targetId;
    linkTargetSelect.disabled = true;
  }
  if (runLinkButton) {
    runLinkButton.disabled = true;
  }
  linkAnimationHandle = requestAnimationFrame(advanceLinkAnimation);
}

function startFocusAnimation(targetScale, options = {}) {
  stopLiveZoom();
  stopLinkAnimation(true, false);

  const restoreLock = state.lockToPreset;
  const restoreFast = state.fastMode;

  if (!state.lockToPreset) {
    state.lockToPreset = true;
    lockPresetToggle.checked = true;
  }
  enforcePresetCenter();
  updateLiveZoomControls();
  updateLockIndicator();

  if (!state.fastMode) {
    state.fastMode = true;
    fastModeToggle.checked = true;
    if (noteElement) noteElement.textContent = FAST_MODE_NOTE;
    resizeCanvas();
  }

  linkAnimationState = {
    mode: 'focus',
    startScale: state.view.scale,
    targetScale: clamp(targetScale, MIN_SCALE, MAX_SCALE),
    startCenter: { x: state.view.centerX, y: state.view.centerY },
    restoreLock,
    restoreFast,
    options,
    startTime: null
  };

  if (linkTargetSelect) {
    linkTargetSelect.disabled = true;
  }
  if (runLinkButton) {
    runLinkButton.disabled = true;
  }

  linkAnimationHandle = requestAnimationFrame(advanceLinkAnimation);
}

function advanceLinkAnimation(timestamp) {
  if (!linkAnimationState) {
    return;
  }
  const stateInfo = linkAnimationState;
  if (!stateInfo.startTime) {
    stateInfo.startTime = timestamp;
  }

  if (stateInfo.mode === 'focus') {
    const duration = FOCUS_ZOOM_DURATION;
    const progress = Math.min((timestamp - stateInfo.startTime) / duration, 1);
    const eased = easeInOut(progress);
    state.view.scale = clamp(lerp(stateInfo.startScale, stateInfo.targetScale, eased), MIN_SCALE, MAX_SCALE);
    state.view.centerX = stateInfo.startCenter.x;
    state.view.centerY = stateInfo.startCenter.y;
    clampScale();
    updateLockIndicator();
    scheduleRender();
    if (progress >= 1) {
      finalizeFocusAnimation();
      return;
    }
    linkAnimationHandle = requestAnimationFrame(advanceLinkAnimation);
    return;
  }

  let duration;
  if (stateInfo.phase === 'zoomOut') {
    duration = LINK_ZOOM_OUT_DURATION;
  } else if (stateInfo.phase === 'move') {
    duration = LINK_MOVE_DURATION;
  } else {
    duration = LINK_ZOOM_IN_DURATION;
  }

  const progress = Math.min((timestamp - stateInfo.startTime) / duration, 1);
  const eased = easeInOut(progress);

  if (stateInfo.phase === 'zoomOut') {
    state.view.scale = clamp(lerp(stateInfo.startScale, stateInfo.zoomOutScale, eased), MIN_SCALE, MAX_SCALE);
    state.view.centerX = stateInfo.startCenter.x;
    state.view.centerY = stateInfo.startCenter.y;
    scheduleRender();
    if (progress >= 1) {
      stateInfo.phase = 'move';
      stateInfo.startTime = null;
    }
  } else if (stateInfo.phase === 'move') {
    state.view.scale = stateInfo.zoomOutScale;
    state.view.centerX = lerp(stateInfo.startCenter.x, stateInfo.targetCenter.x, eased);
    state.view.centerY = lerp(stateInfo.startCenter.y, stateInfo.targetCenter.y, eased);
    scheduleRender();
    if (progress >= 1) {
      stateInfo.phase = 'zoomIn';
      stateInfo.startTime = null;
    }
  } else {
    state.view.scale = clamp(lerp(stateInfo.zoomOutScale, stateInfo.targetScale, eased), MIN_SCALE, MAX_SCALE);
    state.view.centerX = stateInfo.targetCenter.x;
    state.view.centerY = stateInfo.targetCenter.y;
    scheduleRender();
    if (progress >= 1) {
      finalizeLinkAnimation();
      return;
    }
  }

  linkAnimationHandle = requestAnimationFrame(advanceLinkAnimation);
}

function finalizeLinkAnimation() {
  if (!linkAnimationState) {
    return;
  }

  const { targetPreset, restoreLock, restoreFast } = linkAnimationState;
  linkAnimationHandle = null;
  linkAnimationState = null;

  activePreset = targetPreset;
  presetSelect.value = targetPreset.id;
  state.view.centerX = targetPreset.c.re;
  state.view.centerY = targetPreset.c.im;
  state.view.scale = clamp((targetPreset.span || 3.5) / canvas.width, MIN_SCALE, MAX_SCALE);
  clampScale();
  if (targetPreset.preferredIterations) {
    state.maxIter = clamp(targetPreset.preferredIterations, 50, 5000);
    iterSlider.value = state.maxIter;
    iterNumber.value = state.maxIter;
  }
  setOrbitTrapCenterFromPreset(targetPreset);
  state.linkTargetId = null;

  if (!restoreFast && state.fastMode) {
    state.fastMode = false;
    fastModeToggle.checked = false;
    if (noteElement) noteElement.textContent = defaultNoteText;
    resizeCanvas();
  }

  if (restoreLock) {
    state.lockToPreset = true;
    lockPresetToggle.checked = true;
    enforcePresetCenter();
  }

  if (linkTargetSelect) {
    linkTargetSelect.disabled = false;
    linkTargetSelect.value = '';
  }
  if (runLinkButton) {
    runLinkButton.disabled = true;
  }
  refreshLinkOptions();
  updateLiveZoomControls();
  updateLockIndicator();
  scheduleRender();

  if (demoQueue && demoQueue.length > 0) {
    setTimeout(startNextDemoLink, 250);
  } else {
    resetDemoState();
  }
}

function finalizeFocusAnimation() {
  if (!linkAnimationState || linkAnimationState.mode !== 'focus') {
    return;
  }

  const { restoreLock, restoreFast, options } = linkAnimationState;
  const onDone = options && options.onDone;
  const keepFast = options && options.keepFast;
  const keepLock = options && options.keepLock;

  linkAnimationHandle = null;
  linkAnimationState = null;

  if (!keepFast && !restoreFast && state.fastMode) {
    state.fastMode = false;
    fastModeToggle.checked = false;
    if (noteElement) noteElement.textContent = defaultNoteText;
    resizeCanvas();
  }

  if (!keepLock && restoreLock !== state.lockToPreset) {
    state.lockToPreset = restoreLock;
    lockPresetToggle.checked = restoreLock;
  }
  updateLiveZoomControls();
  updateLockIndicator();
  scheduleRender();

  if (typeof onDone === 'function') {
    setTimeout(onDone, 120);
  }

  if (!demoRunning) {
    if (linkTargetSelect) {
      linkTargetSelect.disabled = false;
    }
    if (runLinkButton) {
      runLinkButton.disabled = !(state.linkTargetId && activePreset);
    }
  }
}
