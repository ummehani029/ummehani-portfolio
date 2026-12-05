// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

// Active navigation link while scrolling
const sections = [...document.querySelectorAll('main section[id]')];
const navItems = [...document.querySelectorAll('.nav-links a')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

// Subtle reveal-on-scroll animation
const revealItems = document.querySelectorAll('.section-heading, .about-panel, .fact-card, .logic-card, .skill-card, .project-card, .journey-card, .vision-panel, .contact-info, .contact-form');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => { item.classList.add('reveal'); revealObserver.observe(item); });
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// Project gallery controls (scroll on compact screens; harmless on wide screens)
const gallery = document.querySelector('.project-gallery');
document.querySelectorAll('.gallery-arrow').forEach(button => {
  button.addEventListener('click', () => {
    if (!gallery) return;
    const direction = button.dataset.direction === 'next' ? 1 : -1;
    const card = gallery.querySelector('.project-card');
    const amount = card ? card.getBoundingClientRect().width + 20 : 320;
    gallery.scrollBy({ left: direction * amount, behavior: 'smooth' });
  });
});

// Contact form prepares an email; no backend service is assumed.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:ummehanishaikh029@gmail.com?subject=${subject}&body=${body}`;
  });
}

// Keep footer year current.
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
