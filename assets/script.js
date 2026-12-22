const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const copyEmailBtn = document.getElementById('copy-email');
const copyFeedback = document.getElementById('copy-feedback');
const yearSpan = document.getElementById('current-year');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
  }
}

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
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
