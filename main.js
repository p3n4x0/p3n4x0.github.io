// Typewriter
(function () {
  const phrases = [
    'Security Engineer',
    'Cloud Security Architect',
    'Penetration Tester',
    'Red Teamer',
    'AppSec Engineer'
  ];
  const el = document.getElementById('typed-text');
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIdx];
    if (deleting) {
      el.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 30);
    } else {
      el.textContent = current.substring(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 70);
    }
  }
  setTimeout(tick, 800);
})();

// Nav scroll state
const nav = document.getElementById('nav');
window.addEventListener('scroll', function () {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Mobile nav toggle
const toggle = document.getElementById('nav-toggle');
const links = document.getElementById('nav-links');

toggle.addEventListener('click', function () {
  toggle.classList.toggle('active');
  links.classList.toggle('open');
});

links.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    toggle.classList.remove('active');
    links.classList.remove('open');
  });
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(function (el) { observer.observe(el); });
