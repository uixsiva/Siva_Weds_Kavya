/*!
 * Invite Blocks - shared building blocks for templates (after kit.js).
 * RSVP form, countdown, map / calendar buttons, gallery + lightbox, story, venues,
 * families, music button, reveal-on-scroll and text fitting. Every template styles
 * the markup itself (see _kit/blocks.css for the neutral base).
 * All user text goes in with textContent - never innerHTML.
 */
(function (w) {
  'use strict';
  var Kit = w.InviteKit, el = Kit.el, t = Kit.t;
  var B = {};

  Kit.addStrings({
    en: {
      tapGates: 'Tap to open the gates', tapSeal: 'Tap the seal to open', tapRibbon: 'Tap to untie the ribbon', tapPlay: 'Tap to play our invite',
      saveDate: 'Save the date', scratchDate: 'Scratch the tiles to reveal the date', revealAll: 'Reveal all', day: 'Day', month: 'Month', year: 'Year',
      meetCouple: 'Meet the couple', theBride: 'The bride', theGroom: 'The groom', thePartner: 'The partner', seeRoute: 'See the route',
      itinerary: 'The Itinerary', dayN: 'Day {n}', details: 'Details', close: 'Close', attire: 'What to wear', whereGather: 'Where we gather',
      scroll: 'Scroll', gettingMarried: 'are getting married', presents: 'With love, our families present', comingSoon: 'The countdown is on',
      timeline: 'Order of celebrations', seeYouFloor: 'See you on the dance floor', ourMoments: 'Beautiful Moments', music: 'Music',
      blessingsTitle: 'With blessings', joinUs: 'Join us', at: 'at', rsvpTitle: 'Will you join us?', invitedTo: 'You are invited to'
    },
    hi: {
      tapGates: 'द्वार खोलने के लिए टैप करें', tapSeal: 'मोहर पर टैप करें', tapRibbon: 'रिबन खोलने के लिए टैप करें', tapPlay: 'निमंत्रण चलाने के लिए टैप करें',
      saveDate: 'तिथि याद रखें', scratchDate: 'तिथि देखने के लिए खुरचें', revealAll: 'सब दिखाएँ', day: 'दिन', month: 'माह', year: 'वर्ष',
      meetCouple: 'वर-वधू', theBride: 'वधू', theGroom: 'वर', thePartner: 'साथी', seeRoute: 'रास्ता देखें',
      itinerary: 'कार्यक्रम', dayN: 'दिन {n}', details: 'विवरण', close: 'बंद करें', attire: 'पोशाक', whereGather: 'स्थान',
      scroll: 'नीचे देखें', gettingMarried: 'विवाह बंधन में बंध रहे हैं', presents: 'सप्रेम, हमारे परिवार प्रस्तुत करते हैं', comingSoon: 'शुभ घड़ी निकट है',
      timeline: 'समारोह क्रम', seeYouFloor: 'नृत्य में मिलते हैं', ourMoments: 'हमारे पल', music: 'संगीत',
      blessingsTitle: 'आशीर्वाद', joinUs: 'पधारें', at: '', rsvpTitle: 'क्या आप आएँगे?', invitedTo: 'आप सादर आमंत्रित हैं'
    }
  });

  var ICON = {
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    dress: '<svg viewBox="0 0 24 24"><path d="M9 3l3 2 3-2 1.5 4-2.5 2 4 12H6l4-12-2.5-2z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  B.ICON = ICON;
  /** Static, trusted SVG markup only (never user text). */
  B.icon = function (name, cls) { var s = document.createElement('span'); s.className = 'ib-ic' + (cls ? ' ' + cls : ''); s.setAttribute('aria-hidden', 'true'); s.innerHTML = ICON[name] || ''; return s; };


  /** Line-art icons per event type (48x48, stroke = currentColor). Static, trusted markup. */
  var EVICON = {
    haldi: '<path d="M8 26h32a16 13 0 0 1-32 0z"/><path d="M14 26c2-6 18-6 20 0"/><path d="M24 5c-3 4-3 7 0 9 3-2 3-5 0-9z"/><path d="M17 43h14"/>',
    mehendi: '<path d="M30 8c-10 0-18 8-18 18 0 8 6 14 13 14 6 0 10-4 10-9 0-4-3-7-7-7-3 0-5 2-5 5"/><path d="M30 8c6 0 9 4 9 9"/><circle cx="26" cy="32" r="1.3"/><circle cx="19" cy="22" r="1.1"/><circle cx="23" cy="15" r="1.1"/>',
    sangeet: '<path d="M9 16c0-4 30-4 30 0v16c0 4-30 4-30 0z"/><path d="M9 16c0 4 30 4 30 0"/><path d="M12 20l5 13 4-14 5 14 4-14 5 13"/>',
    wedding: '<path d="M14 28c0 8 4 13 10 13s10-5 10-13c0-4-4-6-10-6s-10 2-10 6z"/><path d="M18 22h12M15 31h18"/><path d="M24 22c-4-2-9-2-12 1M24 22c4-2 9-2 12 1"/><path d="M24 7c-4 0-6 4-6 8 2 2 10 2 12 0 0-4-2-8-6-8z"/>',
    reception: '<path d="M12 11h10l-1 9a4 4 0 0 1-8 0z"/><path d="M17 24v11M13 35h8"/><path d="M26 13h10l-1 9a4 4 0 0 1-8 0z"/><path d="M31 26v9M27 35h8"/><path d="M24 3v4M19 5l2 2.5M29 5l-2 2.5"/>',
    engagement: '<circle cx="24" cy="30" r="10"/><path d="M19 15l5-6 5 6-5 5z"/><path d="M19 15h10"/>',
    cocktail: '<path d="M10 10h28L24 26z"/><path d="M24 26v14M16 40h16"/><circle cx="27" cy="16" r="2"/>',
    roka: '<circle cx="24" cy="24" r="14"/><path d="M24 14v20M14 24h20"/><circle cx="24" cy="24" r="4"/>',
    bridal_shower: '<path d="M24 8c-7 0-12 5-12 11h24c0-6-5-11-12-11z"/><path d="M24 19v16c0 2-2 4-4 4"/><path d="M16 25v4M24 27v4M32 25v4"/>',
    bachelorette: '<polygon points="24 6 29 17 41 19 32 27 34 39 24 33 14 39 16 27 7 19 19 17"/>',
    other: '<path d="M8 30c4 6 28 6 32 0-6-3-26-3-32 0z"/><path d="M24 27c-4-4-2-11 0-15 2 4 4 11 0 15z"/><path d="M18 39h12"/>'
  };
  EVICON.mehndi = EVICON.mehendi;
  B.EVICON = EVICON;
  B.evIcon = function (type, cls) {
    var s = document.createElement('span'); s.className = 'ib-ev' + (cls ? ' ' + cls : ''); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<svg viewBox="0 0 48 48">' + (EVICON[type] || EVICON.other) + '</svg>'; return s;
  };

  B.strings = function (root) { [].forEach.call((root || document).querySelectorAll('[data-t]'), function (n) { n.textContent = t(n.getAttribute('data-t')); }); };
  B.set = function (name, v) {
    [].forEach.call(document.querySelectorAll('[data-f="' + name + '"]'), function (n) {
      n.textContent = v || '';
      if (n.hasAttribute('data-opt')) n.hidden = !v;
    });
  };
  B.hide = function (id, cond) { var n = typeof id === 'string' ? document.getElementById(id) : id; if (n) n.hidden = !!cond; return !cond; };

  /** Common text fields shared by every template. */
  B.fill = function (D) {
    var m = D.main || {};
    document.documentElement.lang = D.language === 'hi' ? 'hi' : 'en';
    B.strings();
    if (!w.INVITE_DATA) document.title = D.couple + ' · Wedding Invitation';
    B.set('p1', D.partner1.name); B.set('p2', D.partner2.name);
    B.set('p1full', D.partner1.full_name || D.partner1.name); B.set('p2full', D.partner2.full_name || D.partner2.name);
    B.set('couple', D.couple);
    B.set('shortDate', Kit.fmtShortDate(m.date));
    B.set('mainDate', Kit.fmtDate(m.date));
    B.set('mainDateTime', [Kit.fmtDate(m.date), Kit.fmtTime(m.time)].filter(Boolean).join(' · '));
    B.set('mainVenue', m.venue); B.set('mainAddress', m.address);
    B.set('inviteLine', D.invite_line || t('togetherWith'));
    B.set('quote', D.quote);
    B.set('blessing', D.blessing);
    B.set('blessingNote', D.blessing_note || t('blessings'));
    B.set('monogram', D.monogram);
    B.set('hosts', D.hosts);
    B.set('storyTitle', D.story.title || t('ourStory'));
    B.set('hashtag', D.hashtag);
    B.set('brand', Kit.meta.brand || 'Siva & Kavya');
    Kit.applyCredit();
  };

  /** Shrink single-line text until it fits its box (long names). */
  B.fitOne = function (n, min) {
    // 1 line, shrinking to min; then 2 balanced lines, shrinking until the longest word fits too
    n.style.fontSize = ''; n.style.whiteSpace = 'nowrap'; n.style.textWrap = ''; n.style.overflowWrap = 'normal'; n.style.maxWidth = '100%'; n.style.width = '100%'; n.style.minWidth = '0'; n.style.marginLeft = n.style.marginRight = '0';
    var amps = [].filter.call(n.children, function (c) { return !c.hasAttribute('data-f'); });
    amps.forEach(function (c) { c.style.display = ''; });
    n.classList.remove('is-wrapped');
    // the real room: the narrowest content box among the ancestors (flex/grid parents can grow with their content)
    var room = Infinity;
    for (var e = n.parentElement; e && e !== document.documentElement; e = e.parentElement) {
      var cs = getComputedStyle(e), cw = e.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (cw > 0 && cw < room) room = cw;
    }
    room = Math.min(room, document.documentElement.clientWidth - 24) - 4;   // keep off the screen edge; italic overhang
    n.style.maxWidth = Math.floor(room) + 'px'; n.style.marginLeft = n.style.marginRight = 'auto';
    var base = parseFloat(getComputedStyle(n).fontSize), size = base, guard = 0;
    var line = n.offsetHeight;   // one line at the design size
    var over = function () { return n.scrollWidth > n.clientWidth + 1 || (n.classList.contains('is-wrapped') && n.offsetHeight > line * 2.3); };
    while (over() && size > min && guard++ < 80) { size -= 1; n.style.fontSize = size + 'px'; }
    if (!over()) return;
    // wrap like a printed card
    n.style.whiteSpace = 'normal'; n.style.overflowWrap = 'anywhere'; n.style.textWrap = 'balance'; size = base; n.style.fontSize = '';
    n.classList.add('is-wrapped');
    // two lines first (a break allowed beside the '&'), then the '&' on its own line if a name still does not fit
    amps.forEach(function (c) { c.style.display = 'inline-block'; });
    while (over() && size > min && guard++ < 160) { size -= 1; n.style.fontSize = size + 'px'; }
    if (!over()) return;
    amps.forEach(function (c) { c.style.display = 'block'; }); size = base; n.style.fontSize = '';
    while (over() && size > min * 0.7 && guard++ < 240) { size -= 1; n.style.fontSize = size + 'px'; }
    };
    B.fitText = function (sel, min) {
    function run() { [].forEach.call(document.querySelectorAll(sel), function (n) { B.fitOne(n, min || 22); }); }
    run();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    w.addEventListener('resize', run);
    return run;
  };

  /** Adds .in to elements as they scroll into view (once). */
  B.reveal = function (sel, root, margin) {
    var nodes = [].slice.call((root || document).querySelectorAll(sel));
    if (!('IntersectionObserver' in w) || Kit.reducedMotion) { nodes.forEach(function (n) { n.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: margin || '0px 0px -12% 0px', threshold: 0.01 });
    nodes.forEach(function (n) { io.observe(n); });
  };

  /** Map + add-to-calendar buttons for an event (mobile-optimized calendar integration). */
  B.actions = function (e, o) {
    o = o || {};
    var row = el('div', { class: 'ib-actions' + (o.cls ? ' ' + o.cls : '') });
    var map = Kit.mapUrl(e);
    if (map && o.map !== false) { var a = el('a', { class: 'ib-btn', href: map, target: '_blank', rel: 'noopener' }, [B.icon('pin'), o.mapLabel || t('viewMap')]); row.appendChild(a); }
    var ics = Kit.icsUrl(e);
    var gcalWeb = Kit.googleCalUrl ? Kit.googleCalUrl(e) : '';
    if ((gcalWeb || ics) && o.cal !== false) {
      var ua = navigator.userAgent || '';
      var isAndroid = /Android/i.test(ua);
      var supportsAndroidIntent = isAndroid && !/Firefox|Instagram|FBAN|FBAV|Line|Snapchat/i.test(ua);
      var href = gcalWeb || ics;
      var target = '_blank';
      if (supportsAndroidIntent && Kit.googleCalAndroidIntentUrl) {
        href = Kit.googleCalAndroidIntentUrl(e) || href;
        target = '_self';
      }
      var calA = el('a', {
        class: 'ib-btn',
        href: href,
        target: target,
        rel: 'noopener'
      }, [B.icon('cal'), t('addCalendar')]);
      row.appendChild(calA);
    }
    return row.children.length ? row : null;
  };

  /** "Saturday, 12 December 2026 · 6:30 PM – 10:30 PM" */
  B.when = function (e) { return [Kit.fmtDate(e.date), Kit.fmtTimeRange(e)].filter(Boolean).join(' · '); };

  /** Live countdown. box gets 4 units unless it already has [data-cd] nodes. Returns false when there is no date. */
  B.countdown = function (main, box, o) {
    o = o || {};
    if (!box || !main || !main.date) return false;
    var nodes = {};
    if (!box.querySelector('[data-cd]')) {
      [['d', 'days'], ['h', 'hours'], ['m', 'mins'], ['s', 'secs']].forEach(function (u) {
        var b = el('b', { 'data-cd': u[0], text: '0' });
        box.appendChild(el('div', { class: 'ib-cd-unit' }, [b, el('span', { text: t(u[1]) })]));
      });
    }
    ['d', 'h', 'm', 's'].forEach(function (k) { nodes[k] = box.querySelector('[data-cd="' + k + '"]'); });
    var timer = 0, pad = function (n) { return o.pad === false || n > 9 ? String(n) : '0' + n; };
    function tick() {
      var ms = Kit.msUntil(main);
      if (!(ms > 0)) {
        nodes.d.textContent = '00'; nodes.h.textContent = '00';
        nodes.m.textContent = '00'; nodes.s.textContent = '00';
        clearInterval(timer); return;
      }
      var s = Math.floor(ms / 1000);
      nodes.d.textContent = pad(Math.floor(s / 86400)); nodes.h.textContent = pad(Math.floor(s % 86400 / 3600));
      nodes.m.textContent = pad(Math.floor(s % 3600 / 60)); nodes.s.textContent = pad(s % 60);
    }
    tick(); timer = setInterval(tick, 1000);
    return true;
  };

  /** Unique venues across events: [{venue, address, names[], event}] */
  B.venues = function (D) {
    var out = [], seen = {};
    D.events.forEach(function (e) {
      if (!e.venue && !e.address) return;
      var k = (e.venue + '|' + e.address).toLowerCase();
      if (seen[k]) { seen[k].names.push(e.name); return; }
      seen[k] = { venue: e.venue, address: e.address, names: [e.name], event: e };
      out.push(seen[k]);
    });
    return out;
  };
  B.venueCards = function (D, box, cls) {
    (D.events || []).forEach(function (e) {
      if (!e.venue && !e.address) return;
      var map = Kit.mapUrl(e);
      var actions = B.actions ? B.actions(e, { mapLabel: t('directions') }) : null;
      if (actions) {
        var firstBtn = actions.querySelector('a');
        if (firstBtn) firstBtn.classList.add('primary');
      }
      box.appendChild(el('div', { class: 'ib-venue ' + (cls || '') }, [
        el('p', { class: 'ib-venue-for', text: e.name }),
        el('p', { class: 'ib-venue-name', text: e.venue || e.name }),
        e.address ? el('p', { class: 'ib-venue-addr', text: e.address }) : null,
        actions || (map ? el('div', { class: 'ib-actions' }, [el('a', { class: 'ib-btn primary', href: map, target: '_blank', rel: 'noopener' }, [B.icon('pin'), t('directions')])]) : null)
      ]));
    });
    return box.children.length > 0;
  };

  /** Events grouped by date (already sorted). */
  B.byDate = function (events) {
    var out = [], idx = {};
    events.forEach(function (e) {
      var k = e.date || '-';
      if (!idx[k]) { idx[k] = { date: e.date, events: [] }; out.push(idx[k]); }
      idx[k].events.push(e);
    });
    return out;
  };

  /** Dress codes from all events: [{name, dress, type, theme, event}] */
  B.dressCodes = function (D) { return D.events.filter(function (e) { return e.dress_code; }).map(function (e) { return { name: e.name, dress: e.dress_code, type: e.type, theme: e.dress_theme || (Kit.dressTheme && Kit.dressTheme(e)), event: e }; }); };
  B.dressBadge = function (e, opts) { return Kit.dressBadge ? Kit.dressBadge(e, opts) : null; };

  /** Partner families block. */
  B.families = function (D, box, o) {
    o = o || {};
    function fam(p) {
      if (!p.full_name && !p.parents && !o.always) return null;
      return el('div', { class: 'ib-fam' }, [
        el('p', { class: 'ib-fam-name', text: p.full_name || p.name }),
        p.parents ? el('p', { class: 'ib-fam-par', text: p.parents }) : null
      ]);
    }
    var a = fam(D.partner1), b = fam(D.partner2);
    if (a) box.appendChild(a);
    if (a && b) box.appendChild(el('p', { class: 'ib-fam-amp', text: '&' }));
    if (b) box.appendChild(b);
    return !!(a || b);
  };

  B.roleLabel = function (p) { return t(p.role === 'bride' ? 'theBride' : p.role === 'groom' ? 'theGroom' : 'thePartner'); };

  /** Story items. builder(item, i) may return a custom node. */
  B.story = function (D, box, builder) {
    D.story.items.forEach(function (s, i) {
      box.appendChild(builder ? builder(s, i) : el('article', { class: 'ib-story' }, [
        s.photo ? el('img', { src: s.photo, alt: s.title || '', loading: 'lazy', decoding: 'async' }) : null,
        el('div', { class: 'ib-story-text' }, [
          s.date_label ? el('p', { class: 'ib-story-date', text: s.date_label }) : null,
          s.title ? el('h4', { text: s.title }) : null,
          s.text ? el('p', { text: s.text }) : null
        ])
      ]));
    });
    return D.story.items.length > 0;
  };

  /** Gallery grid + a shared lightbox. */
  var lb = null;
  function lightbox() {
    if (lb) return lb;
    lb = el('div', { class: 'ib-lightbox', role: 'dialog', 'aria-modal': 'true', hidden: true }, [
      el('button', { type: 'button', class: 'ib-lb-close', 'aria-label': t('close') }, [B.icon('close')]),
      el('img', { alt: '' }), el('p')
    ]);
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.ib-lb-close')) lb.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb) lb.hidden = true; });
    document.body.appendChild(lb);
    return lb;
  }
  B.openPhoto = function (url, caption) { var l = lightbox(); l.querySelector('img').src = url; l.querySelector('img').alt = caption || ''; l.querySelector('p').textContent = caption || ''; l.hidden = false; };
  B.gallery = function (D, grid, builder) {
    D.photos.gallery.forEach(function (g, i) {
      var b = builder ? builder(g, i) : el('figure', { class: 'ib-ph' }, [
        el('img', { src: g.url, alt: g.caption || '', loading: 'lazy', decoding: 'async' }),
        g.caption ? el('span', { class: 'ib-ph-cap', text: g.caption }) : null
      ]);
      grid.appendChild(b);
    });
    return D.photos.gallery.length > 0;
  };

  /** Full RSVP form. Returns false (and builds nothing) when RSVP is off. */
  B.rsvp = function (D, mount, o) {
    o = o || {};
    var R = D.rsvp;
    if (!R.enabled || !mount) return false;
    if (R.deadline) mount.appendChild(el('p', { class: 'rs-by', text: t('rsvpBy') + ' ' + Kit.fmtDate(R.deadline, { day: 'numeric', month: 'long', year: 'numeric' }) }));
    if (R.note) mount.appendChild(el('p', { class: 'rs-note', text: R.note }));
    var uid = 'rs' + Math.random().toString(36).slice(2, 7);
    var radio = function (v, checked) { return el('label', { class: 'rs-opt' }, [el('input', { type: 'radio', name: 'attending', value: v, checked: checked }), el('span', { text: t(v) })]); };
    var guests = el('input', { name: 'guests', type: 'number', inputmode: 'numeric', min: '0', max: '20', value: '2', 'aria-label': t('guests') });
    var guestRow = el('div', { class: 'rs-field rs-guests' }, [el('span', { class: 'rs-lab', text: t('guests') }),
      el('span', { class: 'rs-stepper' }, [el('button', { type: 'button', 'data-step': '-1', 'aria-label': '−', text: '−' }), guests, el('button', { type: 'button', 'data-step': '1', 'aria-label': '+', text: '+' })])]);
    var evSet = el('fieldset', { class: 'rs-events' }, [el('legend', { text: t('whichEvents') })]);
    if (D.events.length > 1) D.events.forEach(function (e) {
      evSet.appendChild(el('label', { class: 'rs-chk' }, [el('input', { type: 'checkbox', name: 'events', value: e.name, checked: true }), el('span', { text: e.name })]));
    }); else evSet.hidden = true;
    var msg = el('p', { class: 'rs-msg', role: 'status', 'aria-live': 'polite' });
    var send = el('button', { class: 'ib-btn primary rs-send', type: 'submit', text: t('send') });
    var form = el('form', { class: 'rs-form', novalidate: true, autocomplete: 'on' }, [
      el('label', { class: 'ib-hp' }, ['Website', el('input', { type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' })]),
      el('label', { class: 'rs-field', for: uid + 'n' }, [el('span', { class: 'rs-lab', text: t('yourName') }), el('input', { id: uid + 'n', name: 'name', required: true, maxlength: '120', autocomplete: 'name' })]),
      el('div', { class: 'rs-att', role: 'radiogroup' }, [radio('yes', true), radio('no'), radio('maybe')]),
      guestRow, evSet,
      el('label', { class: 'rs-field' }, [el('span', { class: 'rs-lab', text: t('phone') }), el('input', { name: 'phone', type: 'tel', maxlength: '20', autocomplete: 'tel' })]),
      el('label', { class: 'rs-field' }, [el('span', { class: 'rs-lab', text: t('message') }), el('textarea', { name: 'message', rows: '3', maxlength: '500' })]),
      send, msg
    ]);
    mount.appendChild(form);
    form.addEventListener('click', function (ev) {
      var st = ev.target.getAttribute && ev.target.getAttribute('data-step');
      if (st) guests.value = Math.max(0, Math.min(20, (+guests.value || 0) + (+st)));
    });
    var solo = Kit.guest && (+Kit.guest.party_size || 1) === 1;
    form.addEventListener('change', function (ev) {
      if (ev.target.name === 'attending') { var no = ev.target.value === 'no'; guestRow.hidden = no || solo; evSet.hidden = no || D.events.length < 2; }
    });
    Kit.guestForm(form);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = form.elements, name = f.name.value.trim();
      if (name.length < 2) { msg.className = 'rs-msg err'; msg.textContent = t('yourName') + '?'; f.name.focus(); return; }
      var att = (form.querySelector('input[name=attending]:checked') || {}).value || 'yes';
      var events = att === 'no' ? [] : [].map.call(form.querySelectorAll('input[name=events]:checked'), function (i) { return i.value; });
      var payload = { name: name, attending: att, guests: att === 'no' ? 0 : (+guests.value || 1), events: events, phone: f.phone.value.trim(), message: f.message.value.trim(), website: f.website.value };
      send.disabled = true; send.textContent = t('sending'); msg.className = 'rs-msg'; msg.textContent = '';
      Kit.sendRsvp(payload).then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error);
        msg.textContent = t('thanks');
        form.classList.add('sent');
        if (o.onSent) o.onSent(payload);
        if (R.whatsapp) {
          msg.textContent += ' ' + t('thanksWa');
          var txt = t('waText', { couple: D.couple, name: name, att: t(att), guests: payload.guests, events: events.join(', ') || '-', msg: payload.message });
          setTimeout(function () { w.location.href = Kit.waUrl(R.whatsapp, txt); }, 900);
        }
      }).catch(function (err) {
        msg.className = 'rs-msg err'; msg.textContent = (err && err.message) || t('error');
      }).then(function () { send.disabled = false; send.textContent = Kit.guest ? t('updateReply') : t('send'); });
    });
    var c = el('div', { class: 'rs-contact' });
    if (R.whatsapp) c.appendChild(el('a', { class: 'ib-btn wa', href: Kit.waUrl(R.whatsapp, 'Hello! ' + D.couple), target: '_blank', rel: 'noopener' }, [B.icon('wa'), t('whatsapp') + (R.contact_name ? ' · ' + R.contact_name : '')]));
    if (R.phone) c.appendChild(el('a', { class: 'ib-btn', href: Kit.telUrl(R.phone) }, [B.icon('phone'), t('call') + (R.contact_name && !R.whatsapp ? ' · ' + R.contact_name : '')]));
    if (c.children.length) mount.appendChild(c);
    return true;
  };

  /** Music: a fixed toggle button (#music), hidden until B.musicStart() after the first tap. */
  B.music = function (D, src, btn) {
    if (!D.music.enabled || !btn) return null;
    var m = Kit.music(src);
    m.onchange = function () { btn.classList.toggle('on', m.playing); btn.setAttribute('aria-pressed', m.playing ? 'true' : 'false'); btn.setAttribute('aria-label', m.playing ? t('musicOn') : t('musicOff')); };
    btn.addEventListener('click', function (e) { e.stopPropagation(); m.toggle(); });
    m.start = function () { btn.hidden = false; m.play(); };
    m.onchange();
    return m;
  };

  /** rAF-throttled scroll handler. */
  B.onScroll = function (fn) {
    var ticking = false;
    function go() { ticking = false; fn(w.scrollY || w.pageYOffset || 0); }
    w.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(go); } }, { passive: true });
    w.addEventListener('resize', go);
    go();
  };

  /** Lock / unlock page scroll while an intro cover is shown. */
  B.lock = function (on) { document.documentElement.classList.toggle('ib-locked', !!on); document.body.classList.toggle('ib-locked', !!on); };

  B.autoOpen = /[?&]open=1/.test(w.location.search);

  w.InviteBlocks = B;
})(window);
