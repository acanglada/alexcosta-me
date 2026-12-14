// Alex Costa — static replica behaviour
(function () {
  // Mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.main-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
  }
  // MORE dropdown (tap support; hover handled in CSS)
  document.querySelectorAll('.dropdown > button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        btn.parentElement.classList.toggle('open');
      }
    });
  });
  // Rotating hero background (home), like the original
  var hero = document.querySelector('[data-hero-images]');
  if (hero) {
    var imgs = hero.getAttribute('data-hero-images').split('|').filter(Boolean);
    if (imgs.length > 1) {
      var i = 0;
      setInterval(function () {
        i = (i + 1) % imgs.length;
        hero.style.backgroundImage = "url('" + imgs[i] + "')";
      }, 7000);
    }
  }
  // Forms: endpoint is configured per form via data-endpoint (Formspree).
  // Until a real endpoint is set, show a clear notice instead of failing silently.
  document.querySelectorAll('form[data-endpoint]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var endpoint = form.getAttribute('data-endpoint');
      var status = form.querySelector('.form-status');
      if (!endpoint || endpoint.indexOf('REPLACE_WITH') !== -1) {
        e.preventDefault();
        if (status) {
          status.style.display = 'block';
          status.textContent = 'This form is not connected yet. Please email alex@alexcosta.me directly.';
        }
        return;
      }
      // Real endpoint: submit via fetch so the visitor stays on the page.
      e.preventDefault();
      var btn = form.querySelector('[type=submit]');
      if (btn) btn.disabled = true;
      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (r) {
        if (status) {
          status.style.display = 'block';
          status.textContent = r.ok
            ? 'Thank you — your message has been sent.'
            : 'Something went wrong. Please email alex@alexcosta.me directly.';
        }
        if (r.ok) form.reset();
      }).catch(function () {
        if (status) {
          status.style.display = 'block';
          status.textContent = 'Something went wrong. Please email alex@alexcosta.me directly.';
        }
      }).finally(function () { if (btn) btn.disabled = false; });
    });
  });
})();
