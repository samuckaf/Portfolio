import {
  argbFromHex,
  hexFromArgb,
  Hct,
  MaterialDynamicColors,
  SchemeTonalSpot,
  SchemeExpressive,
  SchemeVibrant,
  SchemeFidelity,
  SchemeContent,
  SchemeNeutral,
  SchemeMonochrome,
} from 'https://cdn.jsdelivr.net/npm/@material/material-color-utilities@0.4.0/+esm';

const SCHEMES = {
  'tonal-spot': SchemeTonalSpot,
  expressive: SchemeExpressive,
  vibrant: SchemeVibrant,
  fidelity: SchemeFidelity,
  content: SchemeContent,
  neutral: SchemeNeutral,
  monochrome: SchemeMonochrome,
};

const ROLES = [
  ['primary', 'primary'],
  ['on-primary', 'onPrimary'],
  ['primary-container', 'primaryContainer'],
  ['on-primary-container', 'onPrimaryContainer'],
  ['secondary', 'secondary'],
  ['on-secondary', 'onSecondary'],
  ['secondary-container', 'secondaryContainer'],
  ['on-secondary-container', 'onSecondaryContainer'],
  ['tertiary', 'tertiary'],
  ['on-tertiary', 'onTertiary'],
  ['tertiary-container', 'tertiaryContainer'],
  ['on-tertiary-container', 'onTertiaryContainer'],
  ['error', 'error'],
  ['on-error', 'onError'],
  ['error-container', 'errorContainer'],
  ['on-error-container', 'onErrorContainer'],
  ['background', 'background'],
  ['on-background', 'onBackground'],
  ['surface', 'surface'],
  ['surface-dim', 'surfaceDim'],
  ['surface-bright', 'surfaceBright'],
  ['surface-container-lowest', 'surfaceContainerLowest'],
  ['surface-container-low', 'surfaceContainerLow'],
  ['surface-container', 'surfaceContainer'],
  ['surface-container-high', 'surfaceContainerHigh'],
  ['surface-container-highest', 'surfaceContainerHighest'],
  ['on-surface', 'onSurface'],
  ['on-surface-variant', 'onSurfaceVariant'],
  ['outline', 'outline'],
  ['outline-variant', 'outlineVariant'],
  ['inverse-surface', 'inverseSurface'],
  ['inverse-on-surface', 'inverseOnSurface'],
  ['inverse-primary', 'inversePrimary'],
];

const PALETTE_GROUPS = [
  {
    title: 'Accent (Primary, Secondary, Tertiary)',
    items: [
      { role: 'primary', fg: 'on-primary' },
      { role: 'on-primary', fg: 'primary' },
      { role: 'primary-container', fg: 'on-primary-container' },
      { role: 'on-primary-container', fg: 'primary-container' },
      { role: 'secondary', fg: 'on-secondary' },
      { role: 'on-secondary', fg: 'secondary' },
      { role: 'secondary-container', fg: 'on-secondary-container' },
      { role: 'on-secondary-container', fg: 'secondary-container' },
      { role: 'tertiary', fg: 'on-tertiary' },
      { role: 'on-tertiary', fg: 'tertiary' },
      { role: 'tertiary-container', fg: 'on-tertiary-container' },
      { role: 'on-tertiary-container', fg: 'tertiary-container' },
    ],
  },
  {
    title: 'Surfaces & Text',
    items: [
      { role: 'surface', fg: 'on-surface' },
      { role: 'surface-dim', fg: 'on-surface' },
      { role: 'surface-bright', fg: 'on-surface' },
      { role: 'surface-container-lowest', fg: 'on-surface' },
      { role: 'surface-container-low', fg: 'on-surface' },
      { role: 'surface-container', fg: 'on-surface' },
      { role: 'surface-container-high', fg: 'on-surface' },
      { role: 'surface-container-highest', fg: 'on-surface' },
      { role: 'on-surface', fg: 'surface' },
      { role: 'on-surface-variant', fg: 'surface' },
      { role: 'outline', fg: 'surface' },
      { role: 'outline-variant', fg: 'on-surface' },
    ],
  },
  {
    title: 'Error & Inverse',
    items: [
      { role: 'error', fg: 'on-error' },
      { role: 'on-error', fg: 'error' },
      { role: 'error-container', fg: 'on-error-container' },
      { role: 'on-error-container', fg: 'error-container' },
      { role: 'inverse-surface', fg: 'inverse-on-surface' },
      { role: 'inverse-on-surface', fg: 'inverse-surface' },
      { role: 'inverse-primary', fg: 'inverse-surface' },
    ],
  },
];

const mdc = new MaterialDynamicColors();
const root = document.documentElement;
const sourcePicker = document.getElementById('source-picker');
const sourceHex = document.getElementById('source-hex');
const schemeSelect = document.getElementById('scheme-select');
const contrastButtons = document.querySelectorAll('[data-contrast]');
const presetDots = document.querySelectorAll('.preset-dot');
const previewModeToggle = document.getElementById('preview-mode-toggle');
const modeBadge = document.getElementById('mode-badge');
const paletteGroupsEl = document.getElementById('palette-groups');
const saveBtn = document.getElementById('save-theme-btn');
const copyCssBtn = document.getElementById('copy-css-btn');
const resetBtn = document.getElementById('reset-theme-btn');
const snackbar = document.getElementById('editor-snackbar');
const snackbarText = document.getElementById('editor-snackbar-text');
const snackbarClose = document.getElementById('editor-snackbar-close');

let state = {
  source: '#6746b8',
  scheme: 'tonal-spot',
  contrast: 0,
  isDark: localStorage.getItem('theme') === 'dark',
  generated: { light: {}, dark: {} },
};

let savedMeta = { source: '#6746b8', scheme: 'tonal-spot', contrast: 0 };
let snackbarTimer;

function showSnackbar(message, isSuccess = false) {
  if (!snackbar || !snackbarText) return;
  snackbarText.textContent = message;
  snackbar.classList.toggle('sucesso', isSuccess);
  snackbar.hidden = false;
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => {
    snackbar.hidden = true;
  }, 3600);
}

snackbarClose?.addEventListener('click', () => {
  clearTimeout(snackbarTimer);
  if (snackbar) snackbar.hidden = true;
});

function buildTokens(source, schemeKey, contrast) {
  const SchemeClass = SCHEMES[schemeKey] || SchemeTonalSpot;
  const hct = Hct.fromInt(argbFromHex(source));

  const generateMode = (isDark) => {
    const scheme = new SchemeClass(hct, isDark, contrast);
    const map = {};
    for (const [cssName, fnName] of ROLES) {
      map[cssName] = hexFromArgb(mdc[fnName]().getArgb(scheme));
    }
    return map;
  };

  return {
    light: generateMode(false),
    dark: generateMode(true),
  };
}

function applyPreviewTokens() {
  const activeTokens = state.isDark ? state.generated.dark : state.generated.light;
  for (const [role, value] of Object.entries(activeTokens)) {
    root.style.setProperty(`--md-sys-color-${role}`, value);
  }
}

function renderPalette() {
  if (!paletteGroupsEl) return;
  const activeTokens = state.isDark ? state.generated.dark : state.generated.light;
  paletteGroupsEl.replaceChildren();

  for (const group of PALETTE_GROUPS) {
    const section = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'palette-group-title';
    title.textContent = group.title;

    const grid = document.createElement('div');
    grid.className = 'swatches-grid';

    for (const item of group.items) {
      const bgHex = activeTokens[item.role];
      const fgHex = activeTokens[item.fg];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-item';
      btn.style.backgroundColor = bgHex;
      btn.style.color = fgHex;

      const label = document.createElement('strong');
      label.textContent = item.role;
      const code = document.createElement('span');
      code.textContent = bgHex;

      btn.append(label, code);
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(bgHex);
          showSnackbar(`Cor copiada: ${item.role} (${bgHex})`, true);
        } catch {
          showSnackbar(`${item.role}: ${bgHex}`);
        }
      });

      grid.appendChild(btn);
    }

    section.append(title, grid);
    paletteGroupsEl.appendChild(section);
  }
}

function syncControls() {
  if (sourcePicker) sourcePicker.value = state.source;
  if (sourceHex) sourceHex.value = state.source;
  if (schemeSelect) schemeSelect.value = state.scheme;

  contrastButtons.forEach((btn) => {
    const val = Number(btn.dataset.contrast);
    const active = val === state.contrast;
    btn.classList.toggle('ativo', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  presetDots.forEach((dot) => {
    dot.classList.toggle('ativo', dot.dataset.color?.toLowerCase() === state.source.toLowerCase());
  });

  if (state.isDark) {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }

  if (previewModeToggle) {
    previewModeToggle.setAttribute('aria-pressed', String(state.isDark));
    const icon = previewModeToggle.querySelector('.material-symbols-rounded');
    if (icon) icon.textContent = state.isDark ? 'light_mode' : 'dark_mode';
  }
  if (modeBadge) {
    modeBadge.textContent = state.isDark ? 'Tema Escuro' : 'Tema Claro';
  }
}

function regenerate() {
  state.generated = buildTokens(state.source, state.scheme, state.contrast);
  syncControls();
  applyPreviewTokens();
  renderPalette();
}

function formatCssBlocks() {
  const formatBlock = (map) =>
    ROLES.map(([role]) => `  --md-sys-color-${role}: ${map[role]};`).join('\n');

  return [
    `/* M3_THEME_META: ${JSON.stringify({ source: state.source, scheme: state.scheme, contrast: state.contrast })} */`,
    `:root {\n${formatBlock(state.generated.light)}\n}`,
    `[data-theme="dark"] {\n${formatBlock(state.generated.dark)}\n}`,
  ].join('\n\n');
}

sourcePicker?.addEventListener('input', (event) => {
  state.source = event.target.value.toLowerCase();
  regenerate();
});

sourceHex?.addEventListener('input', (event) => {
  const val = event.target.value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(val)) {
    state.source = val.toLowerCase();
    regenerate();
  }
});

presetDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    if (!dot.dataset.color) return;
    state.source = dot.dataset.color.toLowerCase();
    regenerate();
  });
});

schemeSelect?.addEventListener('change', (event) => {
  state.scheme = event.target.value;
  regenerate();
});

contrastButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.contrast = Number(btn.dataset.contrast || 0);
    regenerate();
  });
});

previewModeToggle?.addEventListener('click', () => {
  state.isDark = !state.isDark;
  localStorage.setItem('theme', state.isDark ? 'dark' : 'light');
  syncControls();
  applyPreviewTokens();
  renderPalette();
});

saveBtn?.addEventListener('click', async () => {
  try {
    const response = await fetch('/api/theme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: state.source,
        scheme: state.scheme,
        contrast: state.contrast,
        light: state.generated.light,
        dark: state.generated.dark,
      }),
    });

    if (!response.ok) {
      throw new Error('Falha ao salvar no servidor local');
    }

    savedMeta = { source: state.source, scheme: state.scheme, contrast: state.contrast };
    showSnackbar('Tema salvo em assets/css/colors.css!', true);
  } catch {
    showSnackbar('Servidor Node.js local não detectado. Use "Copiar CSS" para atualizar manualmente.');
  }
});

copyCssBtn?.addEventListener('click', async () => {
  const cssText = formatCssBlocks();
  try {
    await navigator.clipboard.writeText(cssText);
    showSnackbar('Tokens CSS (claro e escuro) copiados!', true);
  } catch {
    showSnackbar('Não foi possível acessar a área de transferência.');
  }
});

resetBtn?.addEventListener('click', () => {
  state.source = savedMeta.source;
  state.scheme = savedMeta.scheme;
  state.contrast = savedMeta.contrast;
  regenerate();
  showSnackbar('Restaurado para as cores salvas no portfólio.');
});

async function init() {
  try {
    const res = await fetch('/api/theme', { cache: 'no-store' });
    if (res.ok) {
      const meta = await res.json();
      if (meta.source && /^#[0-9a-fA-F]{6}$/.test(meta.source)) {
        state.source = meta.source.toLowerCase();
      }
      if (meta.scheme && SCHEMES[meta.scheme]) {
        state.scheme = meta.scheme;
      }
      if (typeof meta.contrast === 'number') {
        state.contrast = meta.contrast;
      }
      savedMeta = { source: state.source, scheme: state.scheme, contrast: state.contrast };
    }
  } catch {
    /* modo estático */
  }
  regenerate();
}

init();
