/* Yas Clinic — homepage interactions
 * Programs showcase: tabs, crossfading images and a progress bar
 * that auto-advances every 7s (paused on hover, see styles.css).
 * Everything else on the page is pure CSS.
 */
(function () {
  'use strict';

  var data = window.YAS_THERAPIES || [];
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.th-tab'));
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.th-img'));
  var panel = document.querySelector('.th-panel [role="tabpanel"]');
  var counter = document.querySelector('.th-panel > span');
  if (!tabs.length || !panel) return;

  var active = 0;

  function makeProgress() {
    var bar = document.createElement('span');
    bar.className = 'th-progress';
    bar.addEventListener('animationend', function (e) {
      if (e.target === bar) setActive((active + 1) % tabs.length);
    });
    return bar;
  }

  function setActive(i) {
    active = i;
    tabs.forEach(function (tab, n) {
      var on = n === i;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.style.opacity = on ? '1' : '0.5';
      var track = tab.querySelector('span[aria-hidden="true"]');
      if (track) {
        track.innerHTML = '';
        if (on) track.appendChild(makeProgress());
      }
    });
    imgs.forEach(function (img, n) {
      img.style.opacity = n === i ? '1' : '0';
      img.style.transform = n === i ? 'scale(1)' : 'scale(1.1)';
    });
    var t = data[i];
    if (t) {
      var chip = panel.querySelector('span');
      var h3 = panel.querySelector('h3');
      var p = panel.querySelector('p');
      if (chip) chip.textContent = t.proof;
      if (h3) h3.textContent = t.headline;
      if (p) p.textContent = t.body;
      var more = panel.querySelector('.th-more');
      if (more && t.book) more.setAttribute('data-book', t.book);
      // replay the entrance animation
      panel.classList.remove('fx-up');
      void panel.offsetWidth;
      panel.classList.add('fx-up');
    }
    if (counter) counter.textContent = '0' + (i + 1) + ' / 0' + tabs.length;
  }

  tabs.forEach(function (tab, n) {
    tab.addEventListener('click', function () { setActive(n); });
  });

  // keyboard: left/right arrows move between tabs
  tabs.forEach(function (tab, n) {
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); var k = (n + 1) % tabs.length; tabs[k].focus(); setActive(k); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); var j = (n - 1 + tabs.length) % tabs.length; tabs[j].focus(); setActive(j); }
    });
  });

  setActive(0);
})();
