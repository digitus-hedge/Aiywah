/* Built for every use case: two-step reversible scroll sequence */
(function () {
  var initialized = false;

  function setupUseCases() {
    if (initialized) return;

    var root = document.documentElement;
    var section = document.querySelector(".use-section");
    var scrollArea = document.querySelector(".use-scroll");
    var stage = document.querySelector(".use-stage");
    var mark = document.querySelector(".use-mark");
    var cards = Array.prototype.slice.call(document.querySelectorAll(".use-card"));

    /* Section markup can be inserted asynchronously by the site loader. */
    if (!section || !scrollArea || !stage || !cards.length) return;
    initialized = true;

    var small = window.matchMedia("(max-width: 1100px)");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var ticking = false;
    root.classList.add("js");

    function setStaticLayout() {
      stage.classList.remove("is-cards");
      stage.classList.remove("is-in");
      cards.forEach(function (card) {
        card.style.removeProperty("--dx");
        card.style.removeProperty("--dy");
      });
    }

    function measure() {
      if (small.matches || reduce.matches) return;
      var cx = stage.clientWidth / 2;
      var cy = mark ? mark.offsetTop + mark.offsetHeight / 2 : stage.clientHeight / 2;

      cards.forEach(function (card) {
        var cardX = card.offsetLeft + card.offsetWidth / 2;
        var cardY = card.offsetTop + card.offsetHeight / 2;
        card.style.setProperty("--dx", (cx - cardX) + "px");
        card.style.setProperty("--dy", (cy - cardY) + "px");
      });
    }

    function clamp(value, min, max) {
      return Math.max(min, Math.min(max, value));
    }

    function update() {
      ticking = false;

      if (small.matches || reduce.matches) {
        setStaticLayout();
        return;
      }

      measure();

      var rect = scrollArea.getBoundingClientRect();
      var vh = window.innerHeight;
      var stageHeight = stage.getBoundingClientRect().height;
      var stickyTop = vh * 0.18;
      var scrollSpan = Math.max(1, scrollArea.offsetHeight - stageHeight);
      var progress = clamp((stickyTop - rect.top) / scrollSpan, 0, 1);

      /*
       * Stage 1 (first part): logo + wordmark.
       * Stage 2 (middle): cards emerge and wordmark fades out.
       * Stage 3 (last part): cards return to the logo and wordmark reappears.
       * Class changes are reversible, so scrolling up reverses the sequence.
       */
      var inPinnedSequence = rect.top <= stickyTop && rect.bottom > stickyTop + stageHeight;
      stage.classList.toggle("is-in", inPinnedSequence);
      stage.classList.toggle("is-cards", inPinnedSequence && progress >= 0.28 && progress < 0.72);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll);

    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupUseCases);
  } else {
    setupUseCases();
  }

  if ("MutationObserver" in window) {
    var observer = new MutationObserver(function () {
      if (!initialized && document.querySelector(".use-stage")) {
        setupUseCases();
        if (initialized) observer.disconnect();
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  document.addEventListener("sections:loaded", setupUseCases);
})();