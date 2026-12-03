// Menu toggle and the preview-only request form. This script never sends anything anywhere.
(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('site-nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var form = document.getElementById('request-form'), note = document.getElementById('form-note');
  if (form && note) form.addEventListener('submit', function (e) {
    e.preventDefault();
    note.hidden = false;
    note.textContent = 'This is a preview. Nothing was sent. On the live site, this request goes to Dave, and a request is not a confirmed appointment.';
    note.focus();
  });
})();

// Social icons without a confirmed page yet do nothing (preview only).
document.querySelectorAll('a[data-pending]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
