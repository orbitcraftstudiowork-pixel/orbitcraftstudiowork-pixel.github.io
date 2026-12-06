// ORBITCRAFT AI COMPANY — small, dependency-free enhancements.
// No external trackers. No network calls. No secrets. Works offline.
(function () {
  'use strict';

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    // close on link click
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // Reveal on scroll; everything visible without JS.
  var reveals = document.querySelectorAll('.reveal');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // Schematic office strip: read optional local data file; NEVER fabricate.
  // If no live data, leave the schematic placeholder as-is.
  function markOfficeSchematic() {
    document.querySelectorAll('[data-office]').forEach(function (el) {
      el.setAttribute('data-schematic', 'true');
    });
  }
  markOfficeSchematic();

  // We intentionally do NOT fetch any external or live data on this public draft.
  // The animated office is a schematic; honest note sits beside it in markup.
})();
