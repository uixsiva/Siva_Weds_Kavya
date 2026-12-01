/* Promenade Placards - the couple flip their signs, a rickshaw whisks them off, the route follows. */
(function () {
  'use strict';
  var Kit = window.InviteKit, B = window.InviteBlocks, t = Kit.t, el = Kit.el;
  var $ = function (id) { return document.getElementById(id); };
  var body = document.body, RM = Kit.reducedMotion, hero = $('hero');

  Kit.addStrings({
    en: { tapSigns: 'Tap the signs', replay: 'Replay', followRoute: 'Follow the route', theRoute: 'The Route',
      routeSub: 'Every stop of our celebrations, in order', stopN: 'Stop {n}', lastStop: 'Final stop: forever',
      sign0a: 'PSST…', sign0b: 'TAP US!', sign1a: 'SAVE', sign1b: 'ME!', sign2a: 'NO', sign2b: 'ESCAPE!', sign3a: 'SAVE', sign3b: 'THE DATE',
      cueHehe: 'hehe!', cueHuff: 'hmph!',
      seeYouSign1: 'SEE YOU', seeYouSign2: 'THERE!', typedLine: 'are getting married', psst: 'Psst… we have news!', newsFrom: 'A little announcement' },
    hi: { tapSigns: 'तख़्तियों पर टैप करें', replay: 'फिर से', followRoute: 'रास्ता देखें', theRoute: 'हमारा रास्ता',
      routeSub: 'हमारे हर समारोह का पड़ाव', stopN: 'पड़ाव {n}', lastStop: 'आख़िरी पड़ाव: हमेशा का साथ',
      sign0a: 'सुनिए…', sign0b: 'टैप करें!', sign1a: 'कोई', sign1b: 'बचाओ!', sign2a: 'भागना', sign2b: 'मना है!', sign3a: 'तिथि', sign3b: 'याद रखें',
      cueHehe: 'हीही!', cueHuff: 'हुँह!',
      seeYouSign1: 'मिलते हैं', seeYouSign2: 'वहीं!', typedLine: 'विवाह बंधन में बंध रहे हैं', psst: 'सुनिए… एक खुशख़बरी है!', newsFrom: 'एक छोटी-सी घोषणा' }
  });

  if (RM) body.classList.add('rm');
  Kit.load().then(render).catch(function (e) {
    console.error(e); B.lock(false);
    $('app').textContent = 'Sorry, this invitation could not be loaded.';
  });

  function render(D) {
    body.setAttribute('data-palette', D.theme.palette || 'gulmohar');
    B.fill(D);
    $('crHostsT').hidden = !D.hosts;
    $('kickTxt').textContent = t('psst');
    B.fitText('#hero .names', 24); B.fitText('#finale .names', 22);
    var main = D.main;

    if (main && (main.venue || main.address)) { $('hVenue').textContent = main.venue || main.address; $('hVenue').hidden = false; }
    if (D.photos.couple) { var cp = $('couplePhoto'); cp.querySelector('img').src = D.photos.couple; cp.querySelector('img').alt = D.couple; cp.hidden = false; }
    B.families(D, $('families'), { always: true });
    mainWhen(main);
    if (!B.countdown(main, $('cd'))) $('cdSec').hidden = true;
    B.hide('route', !stops(D));
    B.hide('story', !B.story(D, $('storyList'), function (s) {
      return el('article', { class: 'card reveal' }, [
        s.photo ? el('img', { src: s.photo, alt: s.title || '', loading: 'lazy', decoding: 'async' }) : null,
        s.date_label ? el('p', { class: 'card-date', text: s.date_label }) : null,
        s.title ? el('h3', { text: s.title }) : null,
        s.text ? el('p', { class: 'tx', text: s.text }) : null
      ]);
    }));
    B.hide('gallery', !B.gallery(D, $('galleryGrid'), function (g) {
      return el('figure', { class: 'pin' }, [
        el('img', { src: g.url, alt: g.caption || '', loading: 'lazy', decoding: 'async' }),
        g.caption ? el('span', { text: g.caption }) : null
      ]);
    }));
    var gg = $('galleryGrid');
    if (gg) {
      // 1. Mouse wheel horizontal scroll
      gg.addEventListener('wheel', function (e) {
        if (e.deltaY !== 0) {
          var maxScroll = gg.scrollWidth - gg.clientWidth;
          if ((e.deltaY > 0 && gg.scrollLeft < maxScroll - 2) || (e.deltaY < 0 && gg.scrollLeft > 2)) {
            e.preventDefault();
            gg.scrollLeft += e.deltaY;
          }
        }
      }, { passive: false });

      // 2. Fluid drag to scroll (Mouse swipe for desktop)
      var isDown = false, startX = 0, scrollStart = 0;
      gg.addEventListener('mousedown', function (e) {
        isDown = true;
        gg.classList.add('grabbing');
        startX = e.pageX - gg.offsetLeft;
        scrollStart = gg.scrollLeft;
      });
      window.addEventListener('mouseup', function () {
        if (isDown) { isDown = false; gg.classList.remove('grabbing'); }
      });
      gg.addEventListener('mouseleave', function () {
        if (isDown) { isDown = false; gg.classList.remove('grabbing'); }
      });
      gg.addEventListener('mousemove', function (e) {
        if (!isDown) return;
        e.preventDefault();
        var x = e.pageX - gg.offsetLeft;
        var walk = (x - startX) * 1.3;
        gg.scrollLeft = scrollStart - walk;
      });
    }
    B.hide('venue', !B.venueCards(D, $('venueList')));
    B.hide('rsvp', !B.rsvp(D, $('rsvpMount')));
    B.reveal('.reveal');
    petals();
    route();
    finale();
    intro(D, B.music(D, 'assets/audio/uyirey-violin-bgm.mp3', $('music')));
  }

  function mainWhen(m) {
    var box = $('mainWhen');
    if (!m || (!m.date && !m.venue)) { box.hidden = true; return; }
    if (m.name) box.appendChild(el('p', { class: 'mw-name', text: m.name }));
    if (m.date) box.appendChild(el('p', { class: 'mw-date', text: B.when(m) }));
    if (m.venue || m.address) box.appendChild(el('p', { class: 'mw-venue', text: [m.venue, m.address].filter(Boolean).join(', ') }));
    var a = B.actions(m); if (a) box.appendChild(a);
  }

  /* events as stops along a road */
  function stops(D) {
    var ol = $('stops');
    D.events.forEach(function (e, i) {
      ol.appendChild(el('li', { class: 'stop reveal' }, [
        el('span', { class: 'stop-no', text: String(i + 1), 'aria-hidden': 'true' }),
        el('div', { class: 'stop-head' }, [
          B.evIcon(e.type),
          el('div', null, [el('p', { class: 'stop-kick', text: t('stopN', { n: i + 1 }) }), el('h3', { text: e.name || t('celebrations') })])
        ]),
        (e.date || e.time) ? el('p', { class: 'stop-row' }, [B.icon('cal'), B.when(e)]) : null,
        (e.venue || e.address) ? el('p', { class: 'stop-row' }, [B.icon('pin'), [e.venue, e.address].filter(Boolean).join(', ')]) : null,
        e.description ? el('p', { class: 'stop-desc', text: e.description }) : null,
        e.dress_code ? el('p', { class: 'stop-dress' }, [B.icon('dress'), Kit.dressBadge ? Kit.dressBadge(e, { showLabel: true }) : el('span', { text: t('dressCode') + ': ' + e.dress_code })]) : null,
        B.actions(e, { mapLabel: t('seeRoute') })
      ]));
    });
    if (!ol.children.length) return false;
    $('road').appendChild(el('p', { class: 'road-end', text: t('lastStop') }));
    return true;
  }

  /* the mini rickshaw drives down the road as you scroll */
  function route() {
    var road = $('road'), items = [].slice.call(document.querySelectorAll('.stop'));
    if (RM || !items.length) { road.style.setProperty('--rp', items.length ? '1' : '0'); return; }
    B.onScroll(function () {
      var r = road.getBoundingClientRect(), H = innerHeight;
      if (r.bottom < 0 || r.top > H) return;
      var p = Math.min(1, Math.max(0, (H * .55 - r.top) / r.height));
      road.style.setProperty('--rp', p.toFixed(4));
      var y = r.top + p * (r.height - 44);
      items.forEach(function (li) { li.classList.toggle('here', li.getBoundingClientRect().top < y + 30); });
    });
  }

  function petals() {
    if (RM) return;
    var box = $('petals');
    for (var i = 0; i < 14; i++) {
      var p = document.createElement('i');
      p.style.left = (Math.random() * 100).toFixed(1) + '%';
      p.style.animationDuration = (7 + Math.random() * 7).toFixed(1) + 's';
      p.style.animationDelay = (-Math.random() * 12).toFixed(1) + 's';
      p.style.transform = 'scale(' + (.6 + Math.random() * .7).toFixed(2) + ')';
      box.appendChild(p);
    }
  }

  function finale() {
    var f = $('finale');
    if (RM || !('IntersectionObserver' in window)) { f.classList.add('on'); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { f.classList.add('on'); io.disconnect(); } }, { threshold: .35 });
    io.observe(f);
  }

  /* placard words: [left, right] */
  /* the mini-story: [left sign, right sign, mood, ms on screen]
     1 he jokes "SAVE ME!" (he grins, she rolls her eyes) -> 2 she fires back "NO ESCAPE!" (she smirks, he sulks)
     -> 3 both beam "SAVE THE DATE" -> 4 the date */
  function deck(D) {
    var d = [[t('sign1a'), t('sign1b'), 1, 1750], [t('sign2a'), t('sign2b'), 2, 1750], [t('sign3a'), t('sign3b'), 3, 1500]];
    var dt = Kit.parseDate(D.main && D.main.date);
    if (dt) {
      var mon = '';
      try { mon = dt.toLocaleDateString(Kit.locale(), { month: 'short' }).replace('.', ''); } catch (e) { /* */ }
      d.push([dt.getDate() + ' ' + (Kit.lang === 'hi' ? mon : mon.toUpperCase()), String(dt.getFullYear()), 3, 1300]);
    }
    return d;
  }

  function setSigns(pair, animate) {
    [['signL', 'sl', 0], ['signR', 'sr', 1]].forEach(function (s, k) {
      var btn = $(s[0]), b = $(s[1]);
      function swap() { b.textContent = pair[s[2]]; b.className = pair[s[2]].length > 7 ? 'sm' : ''; if (k === 0 && /\d/.test(pair[0])) b.className += ' accent'; }
      if (!animate) { swap(); return; }
      btn.classList.remove('flip'); void btn.offsetWidth; btn.classList.add('flip');
      setTimeout(swap, 250 + k * 0);
    });
  }

  /* expressions: crossfade the new face layer in over the old one (old stays opaque underneath, so no see-through dip) */
  function setMood(n) {
    var c = $('couple'); if (String(c.getAttribute('data-mood')) === String(n)) return;
    c.setAttribute('data-mood', n);
    [].forEach.call(c.querySelectorAll('.mood'), function (m) {
      var old = m.querySelector('img.on'), nu = m.querySelector('img[data-m="' + n + '"]');
      if (!nu || nu === old) return;
      if (old) { old.classList.remove('on'); old.classList.add('was'); setTimeout(function () { old.classList.remove('was'); }, RM ? 0 : 420); }
      nu.classList.add('on');
    });
    var cues = { 1: ['cueHuff', 'cueHehe'], 2: ['cueHehe', 'cueHuff'] }[n];
    [['cueG', 0], ['cueB', 1]].forEach(function (q) {
      var e = $(q[0]); e.classList.remove('on', 'huff');
      if (!cues) return;
      e.textContent = t(cues[q[1]]); if (cues[q[1]] === 'cueHuff') e.classList.add('huff');
      void e.offsetWidth; e.classList.add('on');
    });
  }

  function honk() {
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      var ctx = honk.ctx || (honk.ctx = new C());
      [0, .22].forEach(function (d) {
        var o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + d;
        o.type = 'square'; o.frequency.setValueAtTime(392, t0); o.frequency.linearRampToValueAtTime(370, t0 + .14);
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.06, t0 + .02); g.gain.exponentialRampToValueAtTime(.001, t0 + .16);
        o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + .18);
      });
    } catch (e) { /* no audio */ }
  }

  function typeLine(words, instant) {
    var box = $('typed'); box.textContent = '';
    words.split(/\s+/).forEach(function (w, i) {
      var s = el('span', { text: w }); box.appendChild(s); box.appendChild(document.createTextNode(' '));
      if (instant) s.className = 'on'; else setTimeout(function () { s.className = 'on'; }, 550 + i * 230);
    });
  }

  /* intro: tap the signs -> flip, flip, flip -> rickshaw -> couple hops in -> text writes in the sky */
  function intro(D, music) {
    var timers = [], state = 'idle', words = t('typedLine'), cards = deck(D), sound = D.music.enabled;
    function cls(c) { hero.className = 'street ' + c; }
    function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function finishPoster() { // static end state (reduced motion / ?open=1): couple holds SAVE THE DATE
      setSigns(cards[2], false); setMood(3); cls('s-done s-text'); typeLine(words, true);
    }
    function unlock() {
      B.lock(false); $('scrollHint').hidden = false; $('replay').hidden = false; state = 'done';
      dispatchEvent(new Event('scroll'));
    }
    function end() { // jump to the end of the animated sequence
      timers.forEach(clearTimeout); timers = [];
      setMood(3); cls('s-gone s-done s-text'); typeLine(words, true); unlock();
    }
    function play() {
      if (state === 'playing') { end(); return; }
      if (state !== 'idle') return;
      state = 'playing'; Kit.vibrate(12);
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      if (music) music.start();
      if (RM) { finishPoster(); unlock(); return; }
      cls('s-play');
      var ms = 0;
      cards.forEach(function (c) { at(ms, function () { setSigns(c, true); at(250, function () { setMood(c[2]); }); }); ms += c[3]; });
      at(ms, function () { cls('s-play s-arrive'); });
      at(ms + 1350, function () { cls('s-play s-arrive s-honk'); if (sound) honk(); Kit.vibrate([20, 60, 20]); });
      at(ms + 1900, function () { cls('s-play s-arrive s-hop'); });
      at(ms + 2650, function () { cls('s-gone s-leave'); });
      at(ms + 3300, function () { cls('s-gone s-leave s-text'); typeLine(words); });
      at(ms + 3300 + 900 + words.split(/\s+/).length * 230, unlock);
    }
    function replay() {
      timers.forEach(clearTimeout); timers = [];
      cls('s-idle'); setSigns([t('sign0a'), t('sign0b')], false); setMood(0); $('typed').textContent = '';
      $('scrollHint').hidden = true; $('replay').hidden = true;
      scrollTo(0, 0); state = 'idle'; setTimeout(play, 60);
    }
    $('replay').addEventListener('click', function (e) { e.stopPropagation(); replay(); });
    $('signL').setAttribute('aria-label', t('tapSigns'));
    if (B.autoOpen) {
      finishPoster(); unlock();
      if (music) {
        $('music').hidden = false;
        var startOnce = function () { if (!music.playing) music.play(); document.removeEventListener('click', startOnce); document.removeEventListener('touchstart', startOnce); };
        document.addEventListener('click', startOnce, { passive: true });
        document.addEventListener('touchstart', startOnce, { passive: true });
      }
      return;
    }
    cls('s-idle'); setSigns([t('sign0a'), t('sign0b')], false);
    B.lock(true);
    hero.addEventListener('click', play);
    setTimeout(function () { $('signL').focus({ preventScroll: true }); }, 50);
  }
})();
