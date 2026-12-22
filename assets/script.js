const root = document.documentElement;
const themeButtons = document.querySelectorAll('.theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const copyEmailBtn = document.getElementById('copy-email');
const copyFeedback = document.getElementById('copy-feedback');
const yearSpan = document.getElementById('current-year');
const filterChips = document.querySelectorAll('.filter-chip');
const projectCards = document.querySelectorAll('.project-card');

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

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme || 'light');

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

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const selected = chip.dataset.filter || 'all';
    filterChips.forEach((item) => item.classList.toggle('active', item === chip));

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
    if (copyFeedback) {
      copyFeedback.textContent = `E-mail copiado: ${email}`;
    }
  } catch {
    if (copyFeedback) {
      copyFeedback.textContent = `Copie manualmente: ${email}`;
    }
  }
});

if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
