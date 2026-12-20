(function () {
  var root = document.documentElement;

  document.getElementById('theme').addEventListener('click', function () {
    var cur = root.getAttribute('data-theme');
    var dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('synapsis-theme', next); } catch (e) {}
  });

  /* The calendar menu is a <details>, so it opens without script; this just closes it
     on Escape or a click elsewhere, which <details> doesn't do on its own. */
  var cal = document.getElementById('cal');
  document.addEventListener('click', function (e) { if (cal.open && !cal.contains(e.target)) cal.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cal.open) { cal.open = false; cal.querySelector('summary').focus(); } });

  /* Skip link target is a heading-less <main>, so hand it focus explicitly */
  document.querySelector('.skip').addEventListener('click', function () { document.getElementById('main').focus(); });
})();
