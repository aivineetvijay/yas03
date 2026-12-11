/* Yas Clinic Khalifa City: booking form, video popup and milestones timeline */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  document.documentElement.classList.add('js');

  function openDialog(d) {
    if (!d) return;
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); }
    else d.setAttribute('open', '');
  }
  function closeDialog(d) {
    if (!d) return;
    if (typeof d.close === 'function') d.close();
    else d.removeAttribute('open');
  }

  /* ---- booking dialog: any [data-book] element opens it ---- */
  var book = $('#book-dialog'), form = $('#book-form'), msg = $('#form-msg'), spec = $('#f-spec');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-book]');
    if (!b || !book) return;
    e.preventDefault();
    var v = b.getAttribute('data-book');
    if (v && spec) {
      for (var i = 0; i < spec.options.length; i++) {
        if (spec.options[i].text === v) { spec.selectedIndex = i; break; }
      }
    }
    if (msg) msg.hidden = true;
    openDialog(book);
  });

  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#f-name').value.trim(), p = $('#f-phone').value.trim();
    msg.hidden = false;
    if (!n || !p) { msg.textContent = 'Please add your name and mobile number.'; return; }
    msg.textContent = 'Thank you, ' + n + '. This form is not yet connected to the booking system, so no request was sent. Please call 800 140.';
  });

  /* ---- stories video dialog ---- */
  var video = $('#video-dialog');
  $$('[data-video]').forEach(function (b) {
    b.addEventListener('click', function () { openDialog(video); });
  });

  /* close buttons and clicks on the backdrop */
  $$('.yc-dialog').forEach(function (d) {
    $$('[data-close]', d).forEach(function (x) { x.addEventListener('click', function () { closeDialog(d); }); });
    d.addEventListener('click', function (e) { if (e.target === d) closeDialog(d); });
  });

  /* ---- milestones: year tabs ---- */
  var tabs = $$('.ms-tab'), panels = $$('.ms-panel');
  function showYear(i) {
    tabs.forEach(function (t, n) {
      t.setAttribute('aria-selected', n === i ? 'true' : 'false');
      t.tabIndex = n === i ? 0 : -1;
    });
    panels.forEach(function (p, n) { p.hidden = n !== i; });
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { showYear(n); });
    t.addEventListener('keydown', function (e) {
      var k = null;
      if (e.key === 'ArrowRight') k = (n + 1) % tabs.length;
      if (e.key === 'ArrowLeft') k = (n - 1 + tabs.length) % tabs.length;
      if (k === null) return;
      e.preventDefault(); tabs[k].focus(); showYear(k);
    });
  });
  if (tabs.length) showYear(0);
})();
