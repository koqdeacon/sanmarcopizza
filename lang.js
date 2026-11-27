/* DE/EN switch shared by index, privacy, terms and support.
   - Short texts: an element carries data-de / data-en (HTML entity-escaped),
     set via innerHTML.
   - Longer texts: two sibling blocks [data-body="de"] / [data-body="en"];
     the other language is hidden.
   - data-de-href / data-de-alt (and -en-) swap links and image alt texts.
   The choice is remembered in localStorage (same key as anleitung.html). */
(function () {
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  var STORAGE_KEY = 'smp-lang';
  var buttons = document.querySelectorAll('.langtoggle button');

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-' + lang + ']').forEach(function (el) {
      el.innerHTML = el.getAttribute('data-' + lang);
    });
    document.querySelectorAll('[data-' + lang + '-href]').forEach(function (el) {
      el.setAttribute('href', el.getAttribute('data-' + lang + '-href'));
    });
    document.querySelectorAll('[data-' + lang + '-alt]').forEach(function (el) {
      el.setAttribute('alt', el.getAttribute('data-' + lang + '-alt'));
    });
    document.querySelectorAll('[data-body]').forEach(function (el) {
      el.hidden = el.getAttribute('data-body') !== lang;
    });
    buttons.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  var saved;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  var initial = saved || ((navigator.language || 'de').toLowerCase().indexOf('en') === 0 ? 'en' : 'de');
  apply(initial);

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });
})();
