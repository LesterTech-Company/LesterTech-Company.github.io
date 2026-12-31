(function () {
  'use strict';
  var approved = new WeakSet();
  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    var message = form.getAttribute('data-confirm');
    if (!message) return;
    if (approved.has(form)) { approved.delete(form); return; }
    if (!window.confirm(message)) event.preventDefault();
  });
  document.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-confirm-submit]');
    if (!button || !button.form) return;
    var form = button.form, message = form.getAttribute('data-confirm');
    if (!message || !window.confirm(message)) return;
    approved.add(form);
    if (typeof form.requestSubmit === 'function') form.requestSubmit();
    else approved.delete(form);
  });
  var dialog = document.querySelector('.project-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  document.querySelectorAll('.gallery-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var image = link.querySelector('img');
      dialog.querySelector('img').src = link.href;
      dialog.querySelector('img').alt = image.alt;
      dialog.querySelector('p').textContent = image.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('.close-gallery').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
}());
