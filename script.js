// Theme toggle (dark/light mode)
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.dataset.theme = currentTheme;
  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  themeToggle.addEventListener('click', () => {
    const newTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  });
}

// Simple page navigation between hero and info sections
const startBtn = document.getElementById('startBtn');
const backBtn = document.getElementById('backBtn');
const hero = document.querySelector('.hero');
const info = document.getElementById('infoSection');
if (startBtn && backBtn && hero && info) {
  startBtn.addEventListener('click', () => {
    hero.hidden = true;
    info.hidden = false;
  });
  backBtn.addEventListener('click', () => {
    info.hidden = true;
    hero.hidden = false;
  });
}
