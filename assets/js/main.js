const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });
}

document.querySelectorAll('#year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

var MARQUEE_SPEED = 60; // logo marquee speed, pixels per second

/* ---------- Section include loader ---------- */
/* Pulls every <div data-include="..."> in from its own .html file, then starts
   the page scripts. Needs to be served over http(s) (Vercel, Live Server,
   Apache ...). It will NOT work if index.html is opened by double-click
   (file://), because browsers block fetch() there. */
(function () {
  var includes = document.querySelectorAll('[data-include]');

  function start() {
    document.documentElement.classList.add('js');
    setupMarquee();
    setupReveal();
    setupProductSuite();
    document.dispatchEvent(new CustomEvent('sections:loaded'));
    if (typeof setupUseCases === 'function') setupUseCases();
    if (typeof setupProductCarousel === 'function') setupProductCarousel();
  }

  if (!includes.length) { start(); return; }

  var pending = includes.length;

  includes.forEach(function (el) {
    var path = el.getAttribute('data-include');
    // always load from the site root so it works from any URL (/, /products, ...)
    if (!/^(https?:)?\/\//.test(path) && path.charAt(0) !== '/') path = '/' + path;

    fetch(path)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (html) { el.innerHTML = html; })
      .catch(function (err) {
        console.error('[include] could not load ' + path + ' (' + err.message + ')');
      })
      .finally(function () {
        pending--;
        if (pending === 0) start();   // one broken include never blocks the rest
      });
  });
})();

/* ---------- Logo marquee ---------- */

function setupMarquee() {
  var track = document.querySelector('.ev-track');
  var firstSet = track && track.querySelector('.ev-logos');

  if (!track || !firstSet || track.dataset.cloned === 'true') return;
  track.dataset.cloned = 'true';

  var clone = firstSet.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('img').forEach(function (img) { img.alt = ''; });
  track.appendChild(clone);

  function setSpeed() {
    var distance = firstSet.getBoundingClientRect().width;
    if (distance) {
      track.style.setProperty('--ev-duration', (distance / MARQUEE_SPEED) + 's');
    }
  }

  setSpeed();
  window.addEventListener('load', setSpeed);
  window.addEventListener('resize', setSpeed);
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  var items = document.querySelectorAll('.ev-left, .ev-item, .reveal-up, .reveal-left, .reveal-right');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // safety net: never leave a revealed block hidden if the observer missed it
  setTimeout(function () {
    items.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      var box = el.getBoundingClientRect();
      if (box.top < window.innerHeight) el.classList.add('is-visible');
    });
  }, 1500);
}

/* ---------- Product suite tab hover ---------- */
function setupProductSuite() {
  var tabs = document.querySelectorAll('.product-suite__tab');
  var title = document.getElementById('product-description-title');
  var description = document.getElementById('product-description-text');
  var previewImg = document.querySelector('.product-suite__preview img');

  if (!tabs.length) return;

  function updateDescription(tab) {
    var dataTitle = tab.dataset.title;
    var dataDesc = tab.dataset.description;

    if (title && dataTitle) {
      title.textContent = dataTitle;
    }
    if (description && dataDesc) {
      description.textContent = dataDesc;
    }

    if (previewImg && tab.dataset.image) {
      previewImg.src = tab.dataset.image;
    }

    tabs.forEach(function (item) {
      var isActive = item === tab;

      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      updateDescription(tab);
    });

    tab.addEventListener('focus', function () {
      updateDescription(tab);
    });
  });

  // Activate first tab on load
  if (tabs.length) {
    updateDescription(tabs[0]);
  }
}

/* ---------- Product feature carousel ---------- */
function setupProductCarousel() {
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
}