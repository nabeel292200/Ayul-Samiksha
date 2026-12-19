(function () {
  var a = document.getElementById('bg-song'), b = document.getElementById('bg-song-btn');
  var want = true, blobUrl = null, taps = ['click', 'touchend', 'keydown'];
  a.volume = .6;
  function ui() { var on = !a.paused; b.style.opacity = on ? '1' : '.6'; b.innerHTML = on ? '&#10074;&#10074;' : '&#9835;'; }
  function play() {
    if (blobUrl && a.src !== blobUrl) a.src = blobUrl;
    var p = a.play();
    if (p) p.catch(function () {});
  }
  // Browsers only allow sound after a real tap, and a swipe does not count,
  // so keep listening until the song is actually playing.
  function tap(e) { if (want && !b.contains(e.target)) play(); }
  function listen(on) { taps.forEach(function (t) { document[on ? 'addEventListener' : 'removeEventListener'](t, tap, true); }); }
  a.addEventListener('playing', function () { listen(false); ui(); });
  a.addEventListener('play', ui);
  a.addEventListener('pause', function () { ui(); if (want) listen(true); }); // interrupted (e.g. a phone call): the next tap resumes
  b.addEventListener('click', function () {
    if (a.paused) { want = true; play(); } else { want = false; listen(false); a.pause(); }
  });
  listen(true); ui();
  play(); // starts at once where the browser allows it

  // iPhones need partial (Range) requests to stream audio and the host does not support them,
  // so download the song once and play it from memory.
  fetch(a.src).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (f) {
    blobUrl = URL.createObjectURL(f);
    if (a.paused || a.readyState < 3) { a.src = blobUrl; if (want) play(); }
  }).catch(function () {});

  // The hero has no off-screen switch of its own: stop its endless animations once it is scrolled away.
  var find = setInterval(function () {
    var pm = document.querySelector('.pm'), hero = pm && pm.closest('section');
    if (!hero) return;
    clearInterval(find);
    new IntersectionObserver(function (e) { hero.toggleAttribute('data-rgw-off', !e[e.length - 1].isIntersecting); }).observe(hero);
  }, 500);
  // Pinching in makes iPhones re-draw every animated, shadowed or blurred layer at the larger size, which runs
  // Safari out of memory ("A problem repeatedly occurred"). While zoomed in, switch those effects off.
  var vv = window.visualViewport, root = document.documentElement;
  if (vv) {
    var zt, setZ = function () { root.classList.toggle('rgw-zoomed', vv.scale > 1.02); };
    vv.addEventListener('resize', function () { clearTimeout(zt); setZ(); zt = setTimeout(setZ, 250); });
  }
})();
