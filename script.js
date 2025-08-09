const links = document.querySelectorAll('.nav-links a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = '#' + entry.target.id;
    const link = document.querySelector(`.nav-links a[href="${id}"]`);
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.remove('active'));
      if (link) link.classList.add('active');
    }
  });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
sections.forEach(sec => observer.observe(sec));
document.querySelector('.nav-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});
document.getElementById('year').textContent = new Date().getFullYear();
