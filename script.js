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

const heroCarousel = document.querySelector('.hero-carousel');

if (heroCarousel) {
  const slidesContainer = heroCarousel.querySelector('.hero-slides');
  const controls = heroCarousel.querySelector('.hero-controls');
  const pagination = heroCarousel.querySelector('.hero-carousel-pagination');
  const previousButton = heroCarousel.querySelector('.hero-carousel-previous');
  const nextButton = heroCarousel.querySelector('.hero-carousel-next');
  const rotationButton = heroCarousel.querySelector('.hero-carousel-toggle');
  const introductionSlide = heroCarousel.querySelector('.hero-slide');
  const serviceCards = [...document.querySelectorAll('.services-grid .service-card')];

  if (
    slidesContainer &&
    controls &&
    pagination &&
    previousButton &&
    nextButton &&
    rotationButton &&
    introductionSlide &&
    serviceCards.length > 0
  ) {
    const slides = [introductionSlide];

    serviceCards.forEach((serviceCard) => {
      const card = serviceCard.cloneNode(true);
      const title = card.querySelector('h3')?.textContent.trim() ?? 'Service';
      const slide = document.createElement('div');

      card.classList.add('hero-service-card');
      card.removeAttribute('data-scroll-reveal');

      slide.className = 'hero-slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', title);
      slide.append(card);
      slidesContainer.append(slide);
      slides.push(slide);
    });

    const slideCount = slides.length;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dots = slides.map((slide, index) => {
      const label = index === 0
        ? 'Introduction'
        : slide.querySelector('h3')?.textContent.trim() ?? `Slide ${index + 1}`;
      const dot = document.createElement('button');

      dot.className = 'hero-carousel-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to slide ${index + 1}: ${label}`);
      dot.addEventListener('click', () => {
        showSlide(index, index > activeSlide ? 1 : -1);
        scheduleRotation();
      });
      pagination.append(dot);
      return dot;
    });

    let activeSlide = 0;
    let rotationEnabled = !reducedMotion.matches;
    let rotationTimer;
    let transitionTimer;

    const updateRotationControl = () => {
      const isRotating = rotationEnabled;
      rotationButton.setAttribute(
        'aria-label',
        isRotating ? 'Pause automatic rotation' : 'Start automatic rotation'
      );
      rotationButton.querySelector('span').textContent = isRotating ? 'Ⅱ' : '▶';
      const isAutoRotationActive = isRotating &&
        !document.hidden &&
        !heroCarousel.matches(':focus-within');
      heroCarousel.classList.toggle('is-auto-rotating', isAutoRotationActive);
      slidesContainer.setAttribute('aria-live', isAutoRotationActive ? 'off' : 'polite');
    };

    const updateSlideState = () => {
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeSlide;
        slide.setAttribute('aria-hidden', String(!isActive));
        slide.inert = !isActive;
        if (slideIndex === 0) {
          slide.setAttribute('aria-label', `Slide 1 of ${slideCount}: Introduction`);
        } else {
          const label = slide.querySelector('h3')?.textContent.trim() ?? 'Service';
          slide.setAttribute('aria-label', `Slide ${slideIndex + 1} of ${slideCount}: ${label}`);
        }
        dots[slideIndex].setAttribute('aria-current', String(isActive));
      });
    };

    const clearSlideTransitions = () => {
      window.clearTimeout(transitionTimer);
      transitionTimer = undefined;
      slides.forEach((slide) => {
        slide.classList.remove(
          'is-entering-from-left',
          'is-entering-from-right',
          'is-leaving-left',
          'is-leaving-right'
        );
      });
    };

    const showSlide = (index, direction = 1) => {
      const nextSlide = (index + slideCount) % slideCount;
      if (nextSlide === activeSlide) return;

      const outgoingSlide = slides[activeSlide];
      const incomingSlide = slides[nextSlide];
      clearSlideTransitions();

      outgoingSlide.classList.remove('is-active');
      outgoingSlide.classList.add(direction > 0 ? 'is-leaving-left' : 'is-leaving-right');
      incomingSlide.classList.add(
        'is-active',
        direction > 0 ? 'is-entering-from-right' : 'is-entering-from-left'
      );
      activeSlide = nextSlide;
      updateSlideState();

      if (reducedMotion.matches) {
        clearSlideTransitions();
        return;
      }

      transitionTimer = window.setTimeout(clearSlideTransitions, 450);
    };

    const clearRotationTimer = () => {
      window.clearTimeout(rotationTimer);
      rotationTimer = undefined;
    };

    const scheduleRotation = () => {
      clearRotationTimer();
      updateRotationControl();

      if (
        !rotationEnabled ||
        document.hidden ||
        heroCarousel.matches(':focus-within')
      ) {
        return;
      }

      rotationTimer = window.setTimeout(() => {
        showSlide(activeSlide + 1);
        scheduleRotation();
      }, 5000);
    };

    updateSlideState();
    controls.hidden = false;
    heroCarousel.classList.add('is-ready');

    previousButton.addEventListener('click', () => {
      showSlide(activeSlide - 1, -1);
      scheduleRotation();
    });

    nextButton.addEventListener('click', () => {
      showSlide(activeSlide + 1, 1);
      scheduleRotation();
    });

    rotationButton.addEventListener('click', () => {
      rotationEnabled = !rotationEnabled;
      scheduleRotation();
    });

    heroCarousel.addEventListener('focusin', () => {
      clearRotationTimer();
      updateRotationControl();
    });
    heroCarousel.addEventListener('focusout', (event) => {
      if (!heroCarousel.contains(event.relatedTarget)) scheduleRotation();
    });

    heroCarousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(activeSlide + 1, 1);
        scheduleRotation();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(activeSlide - 1, -1);
        scheduleRotation();
      }
    });

    document.addEventListener('visibilitychange', scheduleRotation);
    reducedMotion.addEventListener('change', () => {
      rotationEnabled = !reducedMotion.matches;
      scheduleRotation();
    });
    scheduleRotation();
  }
}
