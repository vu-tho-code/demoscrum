// js/home.js — hiệu ứng “reveal” khi cuộn & parallax nhẹ cho orbs
(function () {
  // Reveal on scroll (IntersectionObserver)
  const items = document.querySelectorAll('[data-animate]');
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => io.observe(el));

  // Parallax nhẹ cho các "orb" theo chuột
  const hero = document.querySelector('.hero-animated');
  if (hero) {
    const orbs = hero.querySelectorAll('.orb');
    hero.addEventListener('mousemove', (ev) => {
      const rect = hero.getBoundingClientRect();
      const cx = ev.clientX - rect.left - rect.width / 2;
      const cy = ev.clientY - rect.top - rect.height / 2;
      orbs.forEach((o, i) => {
        const k = (i + 1) * 0.01; // mức di chuyển
        o.style.transform = `translate(${cx * k}px, ${cy * k}px)`;
      });
    });
    hero.addEventListener('mouseleave', () => {
      orbs.forEach(o => o.style.transform = '');
    });
  }
})();
