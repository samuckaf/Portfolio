const root = document.documentElement;
const siteHeader = document.getElementById('site-header');
const themeButtons = document.querySelectorAll('.theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const copyEmailBtn = document.getElementById('copy-email');
const snackbar = document.getElementById('m3-snackbar');
const snackbarText = document.getElementById('snackbar-text');
const scrollTopFab = document.getElementById('scroll-top-fab');
const yearSpan = document.getElementById('current-year');
const filterButtons = document.querySelectorAll('.connected-btn');
const projectCards = document.querySelectorAll('.project-card');

let snackbarTimer;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);

  const isDark = theme === 'dark';
  themeButtons.forEach((btn) => {
    const icon = btn.querySelector('.material-symbols-rounded');
    const label = btn.querySelector('.theme-label');
    if (icon) {
      icon.textContent = isDark ? 'light_mode' : 'dark_mode';
    }
    if (label) {
      label.textContent = isDark ? 'Claro' : 'Escuro';
    }
  });
}

function showSnackbar(message) {
  if (!snackbar || !snackbarText) return;
  snackbarText.textContent = message;
  snackbar.hidden = false;
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => {
    snackbar.hidden = true;
  }, 3500);
}

function handleScroll() {
  const scrolled = window.scrollY > 24;
  siteHeader?.classList.toggle('is-scrolled', scrolled);
  scrollTopFab?.classList.toggle('is-visible', window.scrollY > 360);
}

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme || 'light');
handleScroll();

window.addEventListener('scroll', handleScroll, { passive: true });

scrollTopFab?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
});

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  const icon = menuToggle.querySelector('.material-symbols-rounded');
  if (icon) {
    icon.textContent = isOpen ? 'close' : 'menu';
  }
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    const icon = menuToggle?.querySelector('.material-symbols-rounded');
    if (icon) {
      icon.textContent = 'menu';
    }
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter || 'all';
    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle('active', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });

    projectCards.forEach((card) => {
      const category = card.dataset.category || '';
      const shouldShow = selected === 'all' || category === selected;
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

copyEmailBtn?.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email || '';
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
    showSnackbar(`E-mail copiado: ${email}`);
  } catch {
    showSnackbar(`Copie manualmente: ${email}`);
  }
});

if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
