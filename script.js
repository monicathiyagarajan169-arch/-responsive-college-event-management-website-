const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.event-card');
const emptyState = document.getElementById('emptyState');
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(f => f.classList.remove('active'));
  filter.classList.add('active');
  const category = filter.dataset.filter;
  let visible = 0;
  cards.forEach(card => {
    const show = category === 'all' || card.dataset.category === category;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });
  emptyState.style.display = visible ? 'none' : 'block';
}));

const toast = document.getElementById('toast');
let toastTimer;
document.querySelectorAll('.register').forEach(button => button.addEventListener('click', () => {
  toast.textContent = `You're interested in ${button.dataset.event}! Registration details coming soon.`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}));

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('formMessage').textContent = 'Thanks! Your message has been noted (demo form).';
  event.target.reset();
});
