const TYPE_SCALE_ROLES = [
  {
    id: 'display-large',
    label: 'Display Large',
    role: 'Display',
    font: 'Brand (Google Sans Flex)',
    sizePx: 57,
    sizeRem: '3.5625rem',
    linePx: 64,
    lineRem: '4rem',
    tracking: '-0.25px',
    opsz: 57,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Clareza visual',
  },
  {
    id: 'display-medium',
    label: 'Display Medium',
    role: 'Display',
    font: 'Brand (Google Sans Flex)',
    sizePx: 45,
    sizeRem: '2.8125rem',
    linePx: 52,
    lineRem: '3.25rem',
    tracking: '0px',
    opsz: 45,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Forma e função',
  },
  {
    id: 'display-small',
    label: 'Display Small',
    role: 'Display',
    font: 'Brand (Google Sans Flex)',
    sizePx: 36,
    sizeRem: '2.25rem',
    linePx: 44,
    lineRem: '2.75rem',
    tracking: '0px',
    opsz: 36,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Sistema tipográfico',
  },
  {
    id: 'headline-large',
    label: 'Headline Large',
    role: 'Headline',
    font: 'Brand (Google Sans Flex)',
    sizePx: 32,
    sizeRem: '2rem',
    linePx: 40,
    lineRem: '2.5rem',
    tracking: '0px',
    opsz: 32,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Como penso um produto',
  },
  {
    id: 'headline-medium',
    label: 'Headline Medium',
    role: 'Headline',
    font: 'Brand (Google Sans Flex)',
    sizePx: 28,
    sizeRem: '1.75rem',
    linePx: 36,
    lineRem: '2.25rem',
    tracking: '0px',
    opsz: 28,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Estudos de Caso & UI',
  },
  {
    id: 'headline-small',
    label: 'Headline Small',
    role: 'Headline',
    font: 'Brand (Google Sans Flex)',
    sizePx: 24,
    sizeRem: '1.5rem',
    linePx: 32,
    lineRem: '2rem',
    tracking: '0px',
    opsz: 24,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Habilidades & Ferramentas',
  },
  {
    id: 'title-large',
    label: 'Title Large',
    role: 'Title',
    font: 'Brand (Google Sans Flex)',
    sizePx: 22,
    sizeRem: '1.375rem',
    linePx: 28,
    lineRem: '1.75rem',
    tracking: '0px',
    opsz: 22,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Biblioteca de Componentes M3',
  },
  {
    id: 'title-medium',
    label: 'Title Medium',
    role: 'Title',
    font: 'Plain (Google Sans Flex)',
    sizePx: 16,
    sizeRem: '1rem',
    linePx: 24,
    lineRem: '1.5rem',
    tracking: '0.15px',
    opsz: 16,
    baselineWeight: 500,
    emphasizedWeight: 700,
    sample: 'UI Design & Sistemas de Design',
  },
  {
    id: 'title-small',
    label: 'Title Small',
    role: 'Title',
    font: 'Plain (Google Sans Flex)',
    sizePx: 14,
    sizeRem: '0.875rem',
    linePx: 20,
    lineRem: '1.25rem',
    tracking: '0.1px',
    opsz: 14,
    baselineWeight: 500,
    emphasizedWeight: 700,
    sample: 'Heurísticas, Fluxos & Prototipagem',
  },
  {
    id: 'body-large',
    label: 'Body Large',
    role: 'Body',
    font: 'Plain (Google Sans Flex)',
    sizePx: 16,
    sizeRem: '1rem',
    linePx: 24,
    lineRem: '1.5rem',
    tracking: '0.5px',
    opsz: 16,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Interfaces acessíveis com contraste equilibrado e hierarquia clara.',
  },
  {
    id: 'body-medium',
    label: 'Body Medium',
    role: 'Body',
    font: 'Plain (Google Sans Flex)',
    sizePx: 14,
    sizeRem: '0.875rem',
    linePx: 20,
    lineRem: '1.25rem',
    tracking: '0.25px',
    opsz: 14,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Organização da arquitetura da informação e jornadas de usuário.',
  },
  {
    id: 'body-small',
    label: 'Body Small',
    role: 'Body',
    font: 'Plain (Google Sans Flex)',
    sizePx: 12,
    sizeRem: '0.75rem',
    linePx: 16,
    lineRem: '1rem',
    tracking: '0.4px',
    opsz: 12,
    baselineWeight: 400,
    emphasizedWeight: 500,
    sample: 'Construído com Material Design 3 e Google Sans Flex.',
  },
  {
    id: 'label-large',
    label: 'Label Large',
    role: 'Label',
    font: 'Plain (Google Sans Flex)',
    sizePx: 14,
    sizeRem: '0.875rem',
    linePx: 20,
    lineRem: '1.25rem',
    tracking: '0.1px',
    opsz: 14,
    baselineWeight: 500,
    emphasizedWeight: 700,
    sample: 'Ver estudos de caso',
  },
  {
    id: 'label-medium',
    label: 'Label Medium',
    role: 'Label',
    font: 'Plain (Google Sans Flex)',
    sizePx: 12,
    sizeRem: '0.75rem',
    linePx: 16,
    lineRem: '1rem',
    tracking: '0.5px',
    opsz: 12,
    baselineWeight: 500,
    emphasizedWeight: 700,
    sample: 'UX/UI CASE STUDY · 2026',
  },
  {
    id: 'label-small',
    label: 'Label Small',
    role: 'Label',
    font: 'Plain (Google Sans Flex)',
    sizePx: 11,
    sizeRem: '0.6875rem',
    linePx: 16,
    lineRem: '1rem',
    tracking: '0.5px',
    opsz: 11,
    baselineWeight: 500,
    emphasizedWeight: 700,
    sample: 'BASELINE · 11PX',
  },
];

const LAB_PRESETS = {
  display: { wght: 700, opsz: 72, size: 57, lh: 1.12, track: -0.25 },
  headline: { wght: 600, opsz: 32, size: 32, lh: 1.25, track: 0 },
  body: { wght: 400, opsz: 16, size: 16, lh: 1.5, track: 0.5 },
  label: { wght: 500, opsz: 11, size: 11, lh: 1.45, track: 0.5 },
};

const root = document.documentElement;
const themeBtn = document.getElementById('study-theme-toggle');
const yearSpan = document.getElementById('study-year');
const snackbar = document.getElementById('study-snackbar');
const snackbarText = document.getElementById('study-snackbar-text');
const snackbarClose = document.getElementById('study-snackbar-close');

let snackbarTimer;

function applyTheme(dark) {
  if (dark) {
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(dark));
    const icon = themeBtn.querySelector('.material-symbols-rounded');
    if (icon) icon.textContent = dark ? 'light_mode' : 'dark_mode';
  }
}

applyTheme(localStorage.getItem('theme') === 'dark');
themeBtn?.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') !== 'dark');
});

function showSnackbar(message, isSuccess = false) {
  if (!snackbar || !snackbarText) return;
  snackbarText.textContent = message;
  snackbar.classList.toggle('sucesso', isSuccess);
  snackbar.hidden = false;
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => {
    snackbar.hidden = true;
  }, 3500);
}

snackbarClose?.addEventListener('click', () => {
  clearTimeout(snackbarTimer);
  if (snackbar) snackbar.hidden = true;
});

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showSnackbar(successMsg, true);
  } catch {
    showSnackbar('Não foi possível acessar a área de transferência.');
  }
}

/* Variable Font Lab */
const ctrlWght = document.getElementById('ctrl-wght');
const ctrlOpsz = document.getElementById('ctrl-opsz');
const ctrlSize = document.getElementById('ctrl-size');
const ctrlLh = document.getElementById('ctrl-lh');
const ctrlTrack = document.getElementById('ctrl-track');
const ctrlZero = document.getElementById('ctrl-slashed-zero');

const valWght = document.getElementById('val-wght');
const valOpsz = document.getElementById('val-opsz');
const valSize = document.getElementById('val-size');
const valLh = document.getElementById('val-lh');
const valTrack = document.getElementById('val-track');

const labSpecimen = document.getElementById('lab-specimen');
const labCssOutput = document.getElementById('lab-css-output');
const presetButtons = document.querySelectorAll('[data-preset]');
const copyLabBtn = document.getElementById('copy-lab-css');

function updateLab() {
  if (!ctrlWght || !ctrlOpsz || !ctrlSize || !ctrlLh || !ctrlTrack || !labSpecimen) return;
  const wght = Number(ctrlWght.value);
  const opsz = Number(ctrlOpsz.value);
  const size = Number(ctrlSize.value);
  const lh = Number(ctrlLh.value);
  const track = Number(ctrlTrack.value);
  const zero = Boolean(ctrlZero?.checked);

  if (valWght) valWght.textContent = String(wght);
  if (valOpsz) valOpsz.textContent = String(opsz);
  if (valSize) valSize.textContent = `${size}px`;
  if (valLh) valLh.textContent = lh.toFixed(2);
  if (valTrack) valTrack.textContent = `${track}px`;

  labSpecimen.style.fontWeight = String(wght);
  labSpecimen.style.fontSize = `${size}px`;
  labSpecimen.style.lineHeight = String(lh);
  labSpecimen.style.letterSpacing = `${track}px`;
  labSpecimen.style.fontVariationSettings = `"opsz" ${opsz}`;
  labSpecimen.style.fontFeatureSettings = zero ? '"zero" 1' : '"zero" 0';
  labSpecimen.style.fontVariantNumeric = zero ? 'slashed-zero' : 'normal';

  const cssSnippet = [
    '.custom-m3-type {',
    '  font-family: var(--md-ref-typeface-brand);',
    `  font-size: ${(size / 16).toFixed(4).replace(/\.?0+$/, '')}rem; /* ${size}px */`,
    `  line-height: ${lh.toFixed(2)};`,
    `  font-weight: ${wght};`,
    `  letter-spacing: ${track}px;`,
    `  font-variation-settings: "opsz" ${opsz};`,
    `  font-feature-settings: ${zero ? '"zero" 1' : '"zero" 0'};`,
    '}',
  ].join('\n');

  if (labCssOutput) labCssOutput.textContent = cssSnippet;
}

[ctrlWght, ctrlOpsz, ctrlSize, ctrlLh, ctrlTrack, ctrlZero].forEach((el) => {
  el?.addEventListener('input', () => {
    presetButtons.forEach((btn) => {
      btn.classList.remove('ativo');
      btn.setAttribute('aria-pressed', 'false');
    });
    updateLab();
  });
});

presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = LAB_PRESETS[btn.dataset.preset];
    if (!preset) return;
    presetButtons.forEach((item) => {
      const active = item === btn;
      item.classList.toggle('ativo', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (ctrlWght) ctrlWght.value = String(preset.wght);
    if (ctrlOpsz) ctrlOpsz.value = String(preset.opsz);
    if (ctrlSize) ctrlSize.value = String(preset.size);
    if (ctrlLh) ctrlLh.value = String(preset.lh);
    if (ctrlTrack) ctrlTrack.value = String(preset.track);
    updateLab();
  });
});

copyLabBtn?.addEventListener('click', () => {
  if (labCssOutput?.textContent) {
    copyText(labCssOutput.textContent, 'CSS do laboratório copiado!');
  }
});

/* Scale Table Rendering */
const scaleTable = document.getElementById('scale-table');
const scaleModeButtons = document.querySelectorAll('.scale-mode-btn');
let currentScaleMode = 'compare';

function buildTokenSnippet(item, isEmphasized) {
  const suffix = isEmphasized ? '-emphasized' : '';
  const prefix = `--md-sys-typescale-${item.id}${suffix}`;
  const weight = isEmphasized ? item.emphasizedWeight : item.baselineWeight;
  return [
    `${prefix}-font: ${item.role === 'Display' || item.role === 'Headline' || item.id === 'title-large' ? 'var(--md-ref-typeface-brand)' : 'var(--md-ref-typeface-plain)'};`,
    `${prefix}-size: ${item.sizeRem}; /* ${item.sizePx}px */`,
    `${prefix}-line-height: ${item.lineRem}; /* ${item.linePx}px */`,
    `${prefix}-weight: ${weight};`,
    `${prefix}-tracking: ${item.tracking};`,
    `${prefix}-opsz: ${item.opsz};`,
  ].join('\n');
}

function createVariantBox(item, isEmphasized) {
  const box = document.createElement('div');
  box.className = 'scale-variant-box';

  const top = document.createElement('div');
  top.className = 'variant-badge-row';

  const pill = document.createElement('span');
  pill.className = isEmphasized ? 'variant-pill is-emphasized' : 'variant-pill';
  pill.textContent = isEmphasized ? 'Emphasized' : 'Baseline';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'btn text small';
  copyBtn.textContent = 'Copiar tokens';
  copyBtn.addEventListener('click', () => {
    const tokenName = `${item.id}${isEmphasized ? '-emphasized' : ''}`;
    copyText(buildTokenSnippet(item, isEmphasized), `Tokens de ${tokenName} copiados!`);
  });

  top.append(pill, copyBtn);

  const sample = document.createElement('p');
  sample.className = `scale-sample typescale-${item.id}${isEmphasized ? '-emphasized' : ''}`;
  sample.textContent = item.sample;

  const specs = document.createElement('div');
  specs.className = 'scale-specs';
  const weight = isEmphasized ? item.emphasizedWeight : item.baselineWeight;
  const specItems = [
    `${item.sizePx}px (${item.sizeRem})`,
    `LH ${item.linePx}px`,
    `wght ${weight}`,
    `tracking ${item.tracking}`,
    `opsz ${item.opsz}`,
  ];
  for (const text of specItems) {
    const chip = document.createElement('span');
    chip.textContent = text;
    specs.appendChild(chip);
  }

  box.append(top, sample, specs);
  return box;
}

function renderScaleTable() {
  if (!scaleTable) return;
  scaleTable.replaceChildren();

  for (const item of TYPE_SCALE_ROLES) {
    const row = document.createElement('article');
    row.className = 'scale-row';

    const header = document.createElement('div');
    header.className = 'scale-row-header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'scale-role-title';
    const title = document.createElement('strong');
    title.className = 'typescale-title-medium-emphasized';
    title.textContent = item.label;
    const tokenCode = document.createElement('code');
    tokenCode.textContent = `--md-sys-typescale-${item.id}-*`;
    titleWrap.append(title, tokenCode);

    const fontBadge = document.createElement('span');
    fontBadge.className = 'typescale-label-medium';
    fontBadge.textContent = item.font;

    header.append(titleWrap, fontBadge);

    const grid = document.createElement('div');
    grid.className = 'scale-variants-grid';

    if (currentScaleMode === 'compare' || currentScaleMode === 'baseline') {
      grid.appendChild(createVariantBox(item, false));
    }
    if (currentScaleMode === 'compare' || currentScaleMode === 'emphasized') {
      grid.appendChild(createVariantBox(item, true));
    }

    row.append(header, grid);
    scaleTable.appendChild(row);
  }
}

scaleModeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentScaleMode = btn.dataset.scaleMode || 'compare';
    scaleModeButtons.forEach((item) => {
      const active = item === btn;
      item.classList.toggle('ativo', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderScaleTable();
  });
});

updateLab();
renderScaleTable();

if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
