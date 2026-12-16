(function () {
  var root = document.documentElement;

  /* Theme toggle */
  document.getElementById('theme').addEventListener('click', function () {
    var cur = root.getAttribute('data-theme');
    var dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('synapsis-theme', next); } catch (e) {}
  });

  /* Hash router: Home, SLCR, Pathways and Who We Are are views of one file.
     Plain classic script, so the site also works when index.html is opened from disk. */
  var views = {
    'home': 'SYNAPSIS: Learning through effort',
    'slcr': 'SLCR | SYNAPSIS',
    'pathways': 'Pathways | SYNAPSIS',
    'who-we-are': 'Who We Are | SYNAPSIS'
  };

  function route(first) {
    var h = location.hash.slice(1);
    var v = (h !== 'home' && views[h]) ? h : 'home';

    document.querySelectorAll('[data-view]').forEach(function (m) {
      m.hidden = m.getAttribute('data-view') !== v;
    });
    document.querySelectorAll('#pages a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.body.classList.toggle('pw', v === 'pathways');
    document.body.classList.toggle('slcr', v === 'slcr');
    document.title = views[v];

    var target = (v === 'home' && h && h !== 'top' && h !== 'home') ? document.getElementById(h) : null;
    if (target) target.scrollIntoView({ behavior: first ? 'auto' : 'smooth' });
    else if (!first || v !== 'home') window.scrollTo(0, 0);
  }
  addEventListener('hashchange', function () { route(false); });
  route(true);

  /* The skip link targets #top, which is only the home view, so send focus to whichever view is showing */
  document.querySelector('.skip').addEventListener('click', function (e) {
    var m = document.querySelector('[data-view]:not([hidden])');
    if (m) { e.preventDefault(); m.focus(); m.scrollIntoView(); }
  });

  /* Pause the wax while the tab is hidden */
  var bg = document.getElementById('bg');
  document.addEventListener('visibilitychange', function () {
    bg.classList.toggle('paused', document.hidden);
  });
})();
