// Mobile navigation: finds the menu button and links, then keeps both open/closed states in sync.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  // Resets the menu classes and accessible state.
  const closeMenu = () => {
    menuToggle.classList.remove('is-open');
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  };

  // Opens or closes the menu and updates the button's accessibility attributes.
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.classList.toggle('is-open');
    navLinks.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  // Closes the mobile menu after a navigation link is selected.
  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  // Desktop navigation does not need the mobile open state.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

// Active-section navigation: pairs each internal navigation link with its target section.
const sectionNavigationLinks = [...document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-action)')]
  .map((link) => ({
    link,
    section: document.querySelector(link.getAttribute('href'))
  }))
  .filter(({ section }) => section);

if (sectionNavigationLinks.length > 0) {
  // Stores the pending animation frame so scroll updates can be batched.
  let activeSectionFrame = 0;

  // Marks the section near the bottom of the header as the current navigation location.
  const updateActiveSection = () => {
    activeSectionFrame = 0;
    const header = document.querySelector('header');
    const activationLine = (header?.getBoundingClientRect().bottom ?? 0) + 24;
    const activeItem = sectionNavigationLinks.find(({ section }) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= activationLine && bounds.bottom > activationLine;
    });

    // On standalone pages, preserve the markup-defined aria-current state.
    if (!activeItem) return;

    // Adds aria-current only to the link for the active section.
    sectionNavigationLinks.forEach(({ link }) => {
      if (activeItem?.link === link) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  // Schedules one active-section update on the next animation frame.
  const scheduleActiveSectionUpdate = () => {
    if (activeSectionFrame) return;
    activeSectionFrame = window.requestAnimationFrame(updateActiveSection);
  };

  // Recalculate the active section as the user scrolls or the viewport changes.
  window.addEventListener('scroll', scheduleActiveSectionUpdate, { passive: true });
  window.addEventListener('resize', scheduleActiveSectionUpdate);
  updateActiveSection();
}

// Scroll reveal: finds elements that opt into the IntersectionObserver animation.
const scrollRevealTargets = document.querySelectorAll('[data-scroll-reveal]');

if (
  scrollRevealTargets.length > 0 &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  // Enables scroll-reveal styles only when the browser and user preference support the effect.
  document.body.classList.add('has-scroll-reveal');

  // Reveals each target once it enters the viewport, then stops observing it.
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

// Hero carousel: combines an introduction slide and cloned service-card slides.
const heroCarousel = document.querySelector('.hero-carousel');

if (heroCarousel) {
  // Cache the elements that control and contain the carousel.
  const slidesContainer = heroCarousel.querySelector('.hero-slides');
  const controls = heroCarousel.querySelector('.hero-controls');
  const pagination = heroCarousel.querySelector('.hero-carousel-pagination');
  const previousButton = heroCarousel.querySelector('.hero-carousel-previous');
  const nextButton = heroCarousel.querySelector('.hero-carousel-next');
  const rotationButton = heroCarousel.querySelector('.hero-carousel-toggle');
  const introductionSlide = heroCarousel.querySelector('.hero-slide');
  const serviceCards = [...document.querySelectorAll('.services-grid .service-card')];

  // Initialize only when every required carousel element and at least one service card exists.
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
    // Start with the existing introduction slide, then append one slide per service card.
    const slides = [introductionSlide];

    serviceCards.forEach((serviceCard) => {
      const card = serviceCard.cloneNode(true);
      const title = card.querySelector('h3')?.textContent.trim() ?? 'Service';
      const slide = document.createElement('div');

      // Remove reveal behavior and adapt the cloned card for carousel presentation.
      card.classList.add('hero-service-card');
      card.removeAttribute('data-scroll-reveal');

      // Add accessible slide semantics and place the cloned card inside the slide.
      slide.className = 'hero-slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', title);
      slide.append(card);
      slidesContainer.append(slide);
      slides.push(slide);
    });

    // Track the total slide count and whether the user prefers reduced motion.
    const slideCount = slides.length;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Create a pagination button for every slide and keep labels/descriptions up to date.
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

    // Carousel state: active slide, automatic rotation, and pending timers.
    let activeSlide = 0;
    let rotationEnabled = !reducedMotion.matches;
    let rotationTimer;
    let transitionTimer;

    // Updates the play/pause button and whether assistive technology should announce changes.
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

    // Synchronizes hidden, inert, accessible-label, and current-dot state for every slide.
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

    // Cancels the transition cleanup timer and removes all temporary transition classes.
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

    // Moves from the active slide to a wrapped target slide using the requested direction.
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

    // Stops and clears the pending automatic-rotation timer.
    const clearRotationTimer = () => {
      window.clearTimeout(rotationTimer);
      rotationTimer = undefined;
    };

    // Resets the five-second timer when rotation is allowed; pauses it when it is not.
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

    // Activate the first slide, reveal the controls, and mark the carousel ready for CSS.
    updateSlideState();
    controls.hidden = false;
    heroCarousel.classList.add('is-ready');

    // Previous/next buttons change slides and restart the automatic rotation timer.
    previousButton.addEventListener('click', () => {
      showSlide(activeSlide - 1, -1);
      scheduleRotation();
    });

    nextButton.addEventListener('click', () => {
      showSlide(activeSlide + 1, 1);
      scheduleRotation();
    });

    // The play/pause button toggles automatic rotation.
    rotationButton.addEventListener('click', () => {
      rotationEnabled = !rotationEnabled;
      scheduleRotation();
    });

    // Pauses rotation while the carousel is keyboard-focusable and resumes after focus leaves.
    heroCarousel.addEventListener('focusin', () => {
      clearRotationTimer();
      updateRotationControl();
    });
    heroCarousel.addEventListener('focusout', (event) => {
      if (!heroCarousel.contains(event.relatedTarget)) scheduleRotation();
    });

    // Adds left/right arrow keyboard navigation.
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

    // Pauses or resumes when the page visibility or reduced-motion preference changes.
    document.addEventListener('visibilitychange', scheduleRotation);
    reducedMotion.addEventListener('change', () => {
      rotationEnabled = !reducedMotion.matches;
      scheduleRotation();
    });
    scheduleRotation();
  }
}
