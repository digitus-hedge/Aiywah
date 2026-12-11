(function () {
  /* ---------- Logo marquee ---------- */
  var SPEED = 60; // pixels per second

  var track = document.querySelector('.ev-track');
  var firstSet = track && track.querySelector('.ev-logos');

  if (track && firstSet) {
    var clone = firstSet.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('img').forEach(function (img) { img.alt = ''; });
    track.appendChild(clone);

    function setSpeed() {
      var distance = firstSet.getBoundingClientRect().width;
      if (distance) {
        track.style.setProperty('--ev-duration', (distance / SPEED) + 's');
      }
    }

    setSpeed();
    window.addEventListener('load', setSpeed);
    window.addEventListener('resize', setSpeed);
  }

})();