(function () {
  /* Launch moment: 12:00 PM Eastern Standard Time. Written with the explicit -05:00 offset so it
     is the same instant for every visitor; daylight time doesn't start until March 14, 2027.
     To change the launch, edit this line, the <time> tag, and the calendar links in index.html. */
  var LAUNCH = new Date('2027-02-14T12:00:00-05:00').getTime();
  /* The wax pool starts rising from here. Only affects the background, not the countdown. */
  var WARM_START = new Date('2026-12-20T00:00:00-05:00').getTime();

  var root = document.documentElement;
  var box = document.getElementById('countdown');
  var live = document.getElementById('live');
  var local = document.getElementById('local');
  var els = { d: document.getElementById('d'), h: document.getElementById('h'), m: document.getElementById('m'), s: document.getElementById('s') };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer, lastMinute = -1, sawCountdown = false;

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  /* A digit that changes slides in from just above, so the tick reads as a tick */
  function set(el, value, animate) {
    if (el.textContent === value) return;
    el.textContent = value;
    if (animate && !reduced && el.animate) el.animate([{ transform: 'translateY(-10%)', opacity: .25 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
  }

  function warm(now) {
    var p = (now - WARM_START) / (LAUNCH - WARM_START);
    root.style.setProperty('--warm', Math.max(0, Math.min(1, p)).toFixed(3));
  }

  function showLive() {
    box.hidden = true;
    local.hidden = true;
    document.querySelector('.when').hidden = true;
    live.hidden = false;
    root.style.setProperty('--warm', 1);
    document.title = 'SYNAPSIS is live';
    /* A visitor who watched the clock hit zero gets moved onto the full site once, after a random
       few seconds so everyone doesn't reload in the same instant. Only works after the files are swapped. */
    if (sawCountdown) {
      try { if (sessionStorage.getItem('synapsis-reloaded')) return; sessionStorage.setItem('synapsis-reloaded', '1'); } catch (e) { return; }
      setTimeout(function () { location.reload(); }, 8000 + Math.random() * 22000);
    }
  }

  var first = true;
  function tick() {
    var now = Date.now();
    var ms = LAUNCH - now;
    if (ms <= 0) { showLive(); return; }
    sawCountdown = true;

    var total = Math.floor(ms / 1000);
    var d = Math.floor(total / 86400);
    var h = Math.floor(total % 86400 / 3600);
    var m = Math.floor(total % 3600 / 60);
    var s = total % 60;

    set(els.d, '' + d, !first);
    set(els.h, pad(h), !first);
    set(els.m, pad(m), !first);
    set(els.s, pad(s), !first);
    box.hidden = false;
    first = false;

    /* Once a minute: screen-reader sentence and the wax level */
    if (m !== lastMinute) {
      lastMinute = m;
      box.setAttribute('aria-label', plural(d, 'day') + ', ' + plural(h, 'hour') + ', ' + plural(m, 'minute') + ' until launch');
      warm(now);
    }

    /* Aim just past the next whole second so the display never skips a number */
    timer = setTimeout(tick, 1000 - (now % 1000) + 15);
  }

  /* Show the launch time on the visitor's own clock when it isn't Eastern already */
  try {
    var parts = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(LAUNCH);
    if (!/\bEST\b/.test(parts)) {
      local.textContent = 'That’s ' + parts + ' where you are.';
      local.hidden = false;
    }
  } catch (e) {}

  document.getElementById('reload').addEventListener('click', function () { location.reload(); });

  /* Timers are throttled in background tabs, so resync the moment the tab is visible again */
  document.addEventListener('visibilitychange', function () {
    document.getElementById('bg').classList.toggle('paused', document.hidden);
    if (!document.hidden) { clearTimeout(timer); tick(); }
  });

  tick();
})();
