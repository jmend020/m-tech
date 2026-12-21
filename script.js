const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  const closeMenu = () => {
    menuToggle.classList.remove('is-open');
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.classList.toggle('is-open');
    navLinks.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

const sectionNavigationLinks = [...document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-action)')]
  .map((link) => ({
    link,
    section: document.querySelector(link.getAttribute('href'))
  }))
  .filter(({ section }) => section);

if (sectionNavigationLinks.length > 0) {
  let activeSectionFrame = 0;

  const updateActiveSection = () => {
    activeSectionFrame = 0;
    const header = document.querySelector('header');
    const activationLine = (header?.getBoundingClientRect().bottom ?? 0) + 24;
    const activeItem = sectionNavigationLinks.find(({ section }) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= activationLine && bounds.bottom > activationLine;
    });

    sectionNavigationLinks.forEach(({ link }) => {
      if (activeItem?.link === link) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const scheduleActiveSectionUpdate = () => {
    if (activeSectionFrame) return;
    activeSectionFrame = window.requestAnimationFrame(updateActiveSection);
  };

  window.addEventListener('scroll', scheduleActiveSectionUpdate, { passive: true });
  window.addEventListener('resize', scheduleActiveSectionUpdate);
  updateActiveSection();
}

const scrollRevealTargets = document.querySelectorAll('[data-scroll-reveal]');

if (
  scrollRevealTargets.length > 0 &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  document.body.classList.add('has-scroll-reveal');

  const scrollRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    rootMargin: '0px 0px -5% 0px',
    threshold: 0
  });

  scrollRevealTargets.forEach((target) => scrollRevealObserver.observe(target));
}
