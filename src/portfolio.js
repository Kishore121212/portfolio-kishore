const themes = {
  1: ['FULL STACK · E-COMMERCE', 'E-Commerce Web Application', 'A full-stack Django storefront with product search, wishlist, cart, checkout, GST, coupons and order tracking using MySQL.'],
  2: ['AI · CLEAN ENERGY', 'SOLSTICE — Solar Energy Management', 'A Python and Django solar management concept with generation monitoring, consumption analytics, prediction and anomaly detection using Scikit-learn.'],
  3: ['DATA · BUSINESS INTELLIGENCE', 'Mobile Sales Analytics Dashboard', 'A Power BI dashboard built around SQL and Excel data, featuring KPI cards, sales trends, filters and customer insights.']
};

document.documentElement.dataset.theme = 'dark';
const themeButton = document.getElementById('theme-toggle');
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  themeButton.textContent = next === 'dark' ? '☀' : '☾';
});

document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('main-nav').classList.toggle('open');
});

const words = ['Software Developer', 'Full Stack Developer', 'AI & ML Enthusiast'];
const typed = document.getElementById('typed-text');
let wordIndex = 0;
let charIndex = 0;
let deleting = false;
setInterval(() => {
  const word = words[wordIndex];
  charIndex += deleting ? -1 : 1;
  typed.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex === word.length) {
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }
}, deleting ? 55 : 85);

const dialog = document.getElementById('project-dialog');
document.querySelectorAll('.detail-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const [tag, title, detail] = themes[button.dataset.project];
    document.getElementById('dialog-tag').textContent = tag;
    document.getElementById('dialog-title').textContent = title;
    document.getElementById('dialog-detail').textContent = detail;
    dialog.showModal();
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
