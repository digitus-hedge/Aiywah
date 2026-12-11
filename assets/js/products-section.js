/* Product feature carousel. No dependencies required. */
(function () {
  var section = document.querySelector('.dp-products');
  if (!section || section.dataset.initialized === 'true') return;
  section.dataset.initialized = 'true';

  var slides = [
    {
      kicker: 'BUILT FOR CONNECTED TEAMS',
      title: 'Operations & Workflow Solutions',
      copy: 'Solutions that streamline field operations and manage end-to-end manufacturing workflows.'
    },
    {
      kicker: 'PLAN WITH CONFIDENCE',
      title: 'Production Planning & MFG ERP',
      copy: 'Bring production schedules, purchasing, inventory, and manufacturing workflows into one clear view.'
    },
    {
      kicker: 'KEEP CUSTOMERS CLOSER',
      title: 'Sales & Customer Management',
      copy: 'Organise customer relationships, track opportunities, and help your team deliver consistent service.'
    },
    {
      kicker: 'MAKE EVERY PROCESS COUNT',
      title: 'Flexible Business Applications',
      copy: 'Connect the tools your business relies on with practical workflows designed around the way your team works.'
    }
  ];

  var kicker = section.querySelector('#dp-feature-kicker');
  var title = section.querySelector('#dp-feature-title');
  var copy = section.querySelector('#dp-feature-copy');
  var current = section.querySelector('#dp-current-slide');
  var total = section.querySelector('#dp-total-slides');
  var progress = section.querySelector('.dp-products__progress span');
  var featureIcon = section.querySelector('.dp-products__feature-icon');
  var buttons = section.querySelectorAll('.dp-products__arrow');
  var index = 0;
  var animationTimer;

  total.textContent = String(slides.length);

  function render(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    var slide = slides[index];

    section.classList.remove('is-changing');
    // Restart the small entrance animation on each slide change.
    void section.offsetWidth;
    section.classList.add('is-changing');

    kicker.textContent = slide.kicker;
    title.textContent = slide.title;
    copy.textContent = slide.copy;
    current.textContent = String(index + 1);
    progress.style.width = ((index + 1) / slides.length) * 100 + '%';

    section.querySelectorAll('.dp-product-card').forEach(function (card, cardIndex) {
      card.classList.toggle('is-active', cardIndex === index % 2);
    });

    window.clearTimeout(animationTimer);
    animationTimer = window.setTimeout(function () {
      section.classList.remove('is-changing');
    }, 400);
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      render(index + Number(button.dataset.direction || 1));
    });
  });

  // Keyboard arrow navigation when focus is inside this section.
  section.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target.matches('a, button')) {
      event.preventDefault();
      render(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  // Optional gentle autoplay: pauses while the user hovers/focuses the section.
  // Remove this block if you want manual controls only.
  var autoplay;
  var startAutoplay = function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || autoplay) return;
    autoplay = window.setInterval(function () {
      if (!document.hidden) render(index + 1);
    }, 7000);
  };
  var stopAutoplay = function () {
    window.clearInterval(autoplay);
    autoplay = undefined;
  };
  section.addEventListener('mouseenter', stopAutoplay);
  section.addEventListener('mouseleave', startAutoplay);
  section.addEventListener('focusin', stopAutoplay);
  section.addEventListener('focusout', function (event) {
    if (!section.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAutoplay();
    else if (!section.matches(':hover') && !section.contains(document.activeElement)) startAutoplay();
  });

  render(0);
  startAutoplay();
})();