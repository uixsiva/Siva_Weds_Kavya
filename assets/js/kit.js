/*!
 * Invite Kit - the tiny shared runtime every template can use.
 * - loads the invite data (server-injected, form preview, or the template's demo.json)
 * - normalises it to the shared schema (docs/SCHEMA.md)
 * - helpers: i18n, dates, maps, calendar (.ics), countdown, RSVP, WhatsApp, music
 * Templates include it with  <script src="../_kit/kit.js"></script>
 * No dependencies. ES5-ish syntax for old Android WebViews.
 */
(function (w) {
  'use strict';
  var script = document.currentScript;
  var KIT_URL = (script && script.src) || w.location.href;
  var ROOT = new URL('../../', KIT_URL).href; // site root, works in sub-folders too
  var PREVIEW_KEY = 'invite-studio:preview';
  // Fallback when the couple did not paste a map link (no Google APIs are used).
  var MAP_SEARCH = 'https://www.openstreetmap.org/search?query=';

  var STR = {
    en: {
      tapToOpen: 'Tap to open', weddingOf: 'The wedding of', togetherWith: 'Together with our families',
      inviteYou: 'invite you to celebrate our wedding', date: 'Date', time: 'Time', muhurtham: 'Muhurtham', venue: 'Venue',
      celebrations: 'The Celebrations', celebrationsTitle: 'Wedding Festivities', celebrationsSub: 'Play to unlock each celebration',
      viewMap: 'View on map', addCalendar: 'Add to calendar', showDetails: 'Just show me the details', playAgain: 'Play again',
      dressCode: 'Dress code', countdown: 'Counting down to forever', days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs',
      married: 'Just married!', ourStory: 'Our Story', gallery: 'Moments', findVenue: 'Find the venue', directions: 'Get directions',
      rsvp: 'RSVP', rsvpSub: 'Kindly let us know if you can join us', rsvpBy: 'Please reply by', yourName: 'Your name',
      yes: 'Joyfully accept', no: 'Regretfully decline', maybe: 'Not sure yet', guests: 'Number of guests',
      whichEvents: 'Which celebrations will you attend?', message: 'A note for the couple (optional)', phone: 'Phone (optional)',
      guestDear: 'Dear {name}', guestSub: 'you are warmly invited', guestSeats: 'We have kept {n} seats for you.', guestSeat: 'We have kept a seat for you.',
      guestReplied: 'Your reply: {att}. You can change it any time below.', updateReply: 'Update my reply',
      guestLinkOff: 'This personal link is no longer active, but you can still reply below.',
      send: 'Send RSVP', sending: 'Sending…', thanks: 'Thank you! Your reply has been saved.', thanksWa: 'Opening WhatsApp so you can send it to the family…',
      error: 'Could not send. Please try again or use WhatsApp.', whatsapp: 'WhatsApp', call: 'Call',
      blessings: 'With the blessings of our elders', families: 'Our Families', hosts: '', and: '&',
      gameScratch: 'Rub the turmeric away', gameHenna: 'Rub the henna away', gameDhol: 'Tap the dhol 3 times',
      gameDiya: 'Press & hold to light the diya', gameButterfly: 'Tap the butterfly', gameCurtain: 'Tap to part the curtain',
      musicOn: 'Music on', musicOff: 'Music off', madeWith: 'Made with', poweredBy: 'Powered by', seeYou: 'See you there',
      waText: 'Hello! RSVP for {couple}\nName: {name}\nAttending: {att}\nGuests: {guests}\nEvents: {events}\n{msg}'
    },
    hi: {
      tapToOpen: 'खोलने के लिए टैप करें', weddingOf: 'शुभ विवाह', togetherWith: 'परिवार सहित',
      inviteYou: 'आपको हमारे विवाह समारोह में सादर आमंत्रित करते हैं', date: 'तिथि', time: 'समय', muhurtham: 'शुभ मुहूर्त', venue: 'स्थान',
      celebrations: 'शुभ अवसर', celebrationsTitle: 'विवाह उत्सव', celebrationsSub: 'हर समारोह खोलने के लिए खेलें',
      viewMap: 'नक्शे पर देखें', addCalendar: 'कैलेंडर में जोड़ें', showDetails: 'सीधे विवरण दिखाएँ', playAgain: 'फिर से',
      dressCode: 'पोशाक', countdown: 'शुभ घड़ी में बाकी', days: 'दिन', hours: 'घंटे', mins: 'मिनट', secs: 'सेकंड',
      married: 'शुभ विवाह सम्पन्न!', ourStory: 'हमारी कहानी', gallery: 'यादें', findVenue: 'स्थान', directions: 'रास्ता देखें',
      rsvp: 'उत्तर दें', rsvpSub: 'कृपया बताएँ कि आप आ रहे हैं', rsvpBy: 'कृपया उत्तर दें', yourName: 'आपका नाम',
      yes: 'ज़रूर आएँगे', no: 'क्षमा करें, नहीं आ पाएँगे', maybe: 'अभी पक्का नहीं', guests: 'अतिथियों की संख्या',
      whichEvents: 'आप किन समारोहों में आएँगे?', message: 'दंपति के लिए संदेश (वैकल्पिक)', phone: 'फ़ोन (वैकल्पिक)',
      guestDear: 'प्रिय {name}', guestSub: 'आप सादर आमंत्रित हैं', guestSeats: 'आपके लिए {n} स्थान रखे गए हैं।', guestSeat: 'आपके लिए एक स्थान रखा गया है।',
      guestReplied: 'आपका उत्तर: {att}। आप इसे नीचे कभी भी बदल सकते हैं।', updateReply: 'उत्तर बदलें',
      guestLinkOff: 'यह व्यक्तिगत लिंक अब सक्रिय नहीं है, फिर भी आप नीचे उत्तर दे सकते हैं।',
      send: 'भेजें', sending: 'भेज रहे हैं…', thanks: 'धन्यवाद! आपका उत्तर सहेज लिया गया।', thanksWa: 'परिवार को भेजने के लिए WhatsApp खुल रहा है…',
      error: 'भेजा नहीं जा सका। कृपया दोबारा कोशिश करें या WhatsApp करें।', whatsapp: 'WhatsApp', call: 'कॉल करें',
      blessings: 'बड़ों के आशीर्वाद से', families: 'हमारे परिवार', hosts: 'सप्रेम', and: 'संग',
      gameScratch: 'हल्दी हटाकर देखें', gameHenna: 'मेहंदी हटाकर देखें', gameDhol: 'ढोल पर 3 बार टैप करें',
      gameDiya: 'दीया जलाने के लिए दबाए रखें', gameButterfly: 'तितली पर टैप करें', gameCurtain: 'पर्दा हटाने के लिए टैप करें',
      musicOn: 'संगीत चालू', musicOff: 'संगीत बंद', madeWith: 'निर्मित', poweredBy: 'Powered by', seeYou: 'आपके आगमन की प्रतीक्षा रहेगी',
      waText: 'नमस्ते! {couple} के विवाह हेतु उत्तर\nनाम: {name}\nआगमन: {att}\nअतिथि: {guests}\nसमारोह: {events}\n{msg}'
    }
  };

  var Kit = { root: ROOT, data: null, meta: w.INVITE_META || {}, lang: 'en' };

  Kit.isPreview = /[?&]preview=1/.test(w.location.search);
  Kit.isLive = !!(w.INVITE_META && w.INVITE_META.slug);
  /** Personal guest link (/i/<slug>/g/<token>): {name, party_size, token, rsvp} from the server, else null. */
  Kit.guest = (Kit.meta.guest && Kit.meta.guest.name) ? Kit.meta.guest : null;

  /** Load the invite data: server-injected > form preview > demo.json */
  Kit.load = function () {
    return loadData().then(function (d) {
      setTimeout(Kit.guestTag, 0);
      setTimeout(Kit.enhanceDressAndFamilies, 0);
      return d;
    });
  };
  function loadData() {
    if (w.INVITE_DATA) return Promise.resolve(Kit.normalize(w.INVITE_DATA));
    if (Kit.isPreview) {
      try {
        var raw = w.localStorage.getItem(PREVIEW_KEY);
        if (raw) return Promise.resolve(Kit.normalize(JSON.parse(raw)));
      } catch (e) { /* fall through to demo */ }
    }
    var ts = Date.now();
    return fetch('assets/data/invite-data.json?t=' + ts, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) return fetch('demo.json?t=' + ts, { cache: 'no-cache' });
      return r;
    }).then(function (r) { return r.json(); }).then(Kit.normalize);
  }

  /*
   * The guest's name on the opening screen: a greeting near the top of the cover (door, gate,
   * envelope, letter, title card, street). [a node that identifies the template, the cover it sits on,
   * optional top offset]. It fades out when the cover opens. Falls back to the top of the page.
   */
  var GUEST_SPOT = [
    ['#cover .cover-names', '#cover', '24%', 'kit-plate'],   // mandap-doors: a nameplate on the upper door panels, under the garland, above the handles
    ['#cover .cv-names', '#cover', '44%', 'kit-plate kit-plate-sm'],   // temple-gates: a nameplate on the gate doors, under the bells, above the ring handles
    ['#cover .ct-names', '#cover', 'calc(env(safe-area-inset-top,0px) + clamp(26px,5vh,48px))'],        // wax-seal
    ['#cover .letter-wrap', '#cover', 'calc(env(safe-area-inset-top,0px) + clamp(104px,18vh,170px))'],    // fresco: below the top-corner flowers, above the letter
    ['#cover .tc', '#cover', 'calc(env(safe-area-inset-top,0px) + clamp(40px,8vh,72px))'],              // sangeet-flow
    ['#hero .kick', '#hero', 'calc(env(safe-area-inset-top,0px) + 22px)'],                               // promenade (the banner moves down a little)
    ['#cover', '#cover', '']
  ];
  /** Readable on any cover: use the cover title's colour and a glass that contrasts with it. */
  function guestTone(tag, scope) {
    try {
      // first visible text colour among the cover's headings (script names can be transparent gradient text)
      var cands = [].slice.call(scope.querySelectorAll('h1, h2, h3, p, .names, .couple, [class*="name"], [class*="title"]')).concat([scope]);
      var c = null, m = null;
      for (var i = 0; i < cands.length && !c; i++) {
        var el = cands[i]; if (el === tag || tag.contains(el) || el.contains(tag) && el !== scope) continue;
        var cs = getComputedStyle(el), mm = cs.color.match(/[\d.]+/g);
        var fill = cs.webkitTextFillColor || '';
        if (!mm || (mm[3] != null && +mm[3] < 0.5) || /rgba\(0, 0, 0, 0\)|transparent/.test(fill) || !el.textContent.trim()) continue;
        c = cs.color; m = mm;
      }
      if (!c) return;
      var lum = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
      tag.style.color = c;
      tag.style.background = lum > 0.55 ? 'rgba(20,12,6,.58)' : 'rgba(255,252,245,.78)';
      tag.style.textShadow = lum > 0.55 ? '0 1px 2px rgba(0,0,0,.5)' : 'none';
    } catch (e) { }
  }
  Kit.guestTag = function () {
    var g = Kit.guest;
    if (!g || document.querySelector('.kit-guest')) return;
    if (!document.getElementById('kit-guest-css')) {
      var st = document.createElement('style'); st.id = 'kit-guest-css';
      st.textContent = '.kit-guest{position:relative;z-index:5;display:inline-flex;flex-direction:column;align-items:center;gap:3px;margin:0 auto 14px;padding:10px 24px 11px;'
        + 'border:1px solid currentColor;border-radius:999px;background:rgba(255,255,255,.12);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);'
        + 'font-style:italic;font-weight:400;font-size:clamp(19px,5.2vw,26px);line-height:1.15;font-family:inherit;color:inherit;max-width:min(92vw,420px);text-align:center;animation:kitG .9s ease both .3s}'
        + '.kit-guest b{font-weight:600;font-style:normal;overflow-wrap:anywhere}.kit-guest small{font-size:.58em;letter-spacing:.14em;text-transform:uppercase;font-style:normal;opacity:.85}'
        + '.kit-guest-wrap{display:flex;justify-content:center;width:100%}'
        + '.kit-guest-wrap.kit-top{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 32px);z-index:20;padding:0 14px;box-sizing:border-box;pointer-events:none;transition:opacity .45s,transform .45s}.kit-top .kit-guest{margin:0}.kit-plate-sm .kit-guest{font-size:clamp(16px,4.3vw,21px);padding:8px 16px 9px}.kit-plate-sm .kit-guest small{font-size:9px}'
        + '#cover:is(.open,.fly,.gone,.crack,.broken,.flap,.slide,.zoom,.untie,.unfold-a,.unfold-c,.away,.rolling)>.kit-top,#hero:not(.s-idle)>.kit-top{opacity:0;transform:translateY(-8px)}'
        + '#kitGuestFallback{position:fixed;top:10px;left:0;right:0;z-index:60;pointer-events:none}'
        + '@keyframes kitG{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.kit-guest{animation:none}}';
      document.head.appendChild(st);
    }
    var tag = document.createElement('p');
    tag.className = 'kit-guest';
    tag.setAttribute('data-guest', '');
    var b = document.createElement('b'); b.textContent = Kit.t('guestDear', { name: g.name });
    var sm = document.createElement('small'); sm.textContent = Kit.t('guestSub');
    tag.appendChild(b); tag.appendChild(sm);
    var wrap = document.createElement('div'); wrap.className = 'kit-guest-wrap'; wrap.appendChild(tag);
    for (var i = 0; i < GUEST_SPOT.length; i++) {
      var probe = document.querySelector(GUEST_SPOT[i][0]), box = probe && document.querySelector(GUEST_SPOT[i][1]);
      if (!box) continue;
      wrap.className += ' kit-top' + (GUEST_SPOT[i][3] ? ' ' + GUEST_SPOT[i][3] : '');
      if (GUEST_SPOT[i][2]) wrap.style.top = GUEST_SPOT[i][2];
      box.appendChild(wrap);
      document.body.classList.add('kit-has-guest');
      guestTone(tag, box);
      return;
    }
    wrap.id = 'kitGuestFallback'; document.body.appendChild(wrap);
  };

  /**
   * Personalise an RSVP form (fields name/attending/guests/events/phone/message) for a guest link:
   * the name is fixed, seats are capped at the party size, an earlier reply is filled in.
   */
  Kit.guestForm = function (form) {
    var g = Kit.guest, f = form && form.elements;
    if (!f) return;
    if (!g) {
      if (Kit.meta.guest_link === 'invalid' || Kit.meta.guest_link === 'inactive') note(form, Kit.t('guestLinkOff'));
      return;
    }
    if (f.name) { f.name.value = g.name; f.name.readOnly = true; f.name.setAttribute('aria-readonly', 'true'); }
    var max = Math.max(1, +g.party_size || 1), prev = g.rsvp;
    if (f.guests) {
      f.guests.max = String(max); f.guests.min = '1';
      f.guests.value = String(prev && prev.guests ? Math.min(prev.guests, max) : max);
      var row = f.guests.closest('.rs-guests, .guests-row');
      if (row && max === 1) row.hidden = true;
      form.addEventListener('click', function (ev) {
        if (ev.target.getAttribute && ev.target.getAttribute('data-step')) setTimeout(function () { f.guests.value = Math.max(1, Math.min(max, +f.guests.value || 1)); }, 0);
      });
    }
    if (f.phone) { var pr = f.phone.closest('label'); if (pr) pr.hidden = true; }
    var lines = [max === 1 ? Kit.t('guestSeat') : Kit.t('guestSeats', { n: max })];
    if (prev && prev.attending) {
      var r = form.querySelector('input[name=attending][value="' + prev.attending + '"]');
      if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      if (Array.isArray(prev.events) && prev.events.length) [].forEach.call(form.querySelectorAll('input[name=events]'), function (c) { c.checked = prev.events.indexOf(c.value) >= 0; });
      if (f.message && prev.message) f.message.value = prev.message;
      lines.push(Kit.t('guestReplied', { att: Kit.t(prev.attending) }));
      var btn = form.querySelector('button[type=submit]');
      if (btn) { btn.textContent = Kit.t('updateReply'); btn.setAttribute('data-guest-update', ''); }
    }
    note(form, lines.join(' '));
    function note(fm, text) {
      var p = document.createElement('p'); p.className = 'kit-guest-note';
      p.style.cssText = 'margin:0 0 12px;font-style:italic;opacity:.85';
      p.textContent = text; fm.insertBefore(p, fm.firstChild);
    }
  };

  function str(v) { return v == null ? '' : String(v).trim(); }

  /* ---------------- Centralised Wedding Configuration (Roles, Family Wording & Event Dress Codes) ---------------- */
  var WEDDING_ROLES = {
    groom: {
      id: 'groom',
      label: 'Groom',
      prefix: { en: 'Son of', hi: 'सुपुत्र' },
      placeholder: 'e.g. Son of Smt. Meera & Sri Raghavan Iyer'
    },
    bride: {
      id: 'bride',
      label: 'Bride',
      prefix: { en: 'Daughter of', hi: 'सुपुत्री' },
      placeholder: 'e.g. Daughter of Smt. Lakshmi & Sri Venkatesh Rao'
    },
    partner: {
      id: 'partner',
      label: 'Partner',
      prefix: { en: 'Child of', hi: 'संतान' },
      placeholder: 'e.g. Child of Smt. Lakshmi & Sri Venkatesh Rao'
    }
  };

  var WEDDING_EVENTS = {
    haldi: {
      id: 'haldi',
      label: 'Haldi',
      defaultDressCode: 'Shades of Yellow',
      theme: { id: 'yellow', bg: '#FEF9C3', text: '#713F12', border: '#FACC15', dot: '#EAB308' }
    },
    mehendi: {
      id: 'mehendi',
      label: 'Mehendi',
      defaultDressCode: 'Shades of Green',
      theme: { id: 'green', bg: '#DCFCE7', text: '#14532D', border: '#4ADE80', dot: '#16A34A' }
    },
    sangeet: {
      id: 'sangeet',
      label: 'Sangeet',
      defaultDressCode: 'Shades of Purple',
      theme: { id: 'purple', bg: '#F3E8FF', text: '#581C87', border: '#C084FC', dot: '#9333EA' }
    },
    engagement: {
      id: 'engagement',
      label: 'Engagement',
      defaultDressCode: 'Elegant Pastels',
      theme: { id: 'pastel', bg: '#FDF2F8', text: '#831843', border: '#F472B6', dot: '#EC4899' }
    },
    cocktail: {
      id: 'cocktail',
      label: 'Cocktail',
      defaultDressCode: 'Black & Gold',
      theme: { id: 'black-gold', bg: '#1C1917', text: '#FDE68A', border: '#D97706', dot: '#F59E0B' }
    },
    wedding: {
      id: 'wedding',
      label: 'Wedding',
      defaultDressCode: 'Traditional & Festive Colours',
      theme: { id: 'traditional', bg: '#FFE4E6', text: '#881337', border: '#FB7185', dot: '#E11D48' }
    },
    reception: {
      id: 'reception',
      label: 'Reception',
      defaultDressCode: 'Formal Elegance',
      theme: { id: 'formal', bg: '#E0E7FF', text: '#1E1B4B', border: '#818CF8', dot: '#4F46E5' }
    },
    roka: {
      id: 'roka',
      label: 'Roka',
      defaultDressCode: 'Shades of Pink',
      theme: { id: 'pink', bg: '#FCE7F3', text: '#831843', border: '#F472B6', dot: '#DB2777' }
    },
    bridal_shower: {
      id: 'bridal_shower',
      label: 'Bridal Shower',
      defaultDressCode: 'Shades of Pink',
      theme: { id: 'pink', bg: '#FCE7F3', text: '#831843', border: '#F472B6', dot: '#EC4899' }
    },
    bachelorette: {
      id: 'bachelorette',
      label: 'Bachelorette',
      defaultDressCode: 'Glamorous Colours',
      theme: { id: 'glam', bg: '#FAE8FF', text: '#701A75', border: '#E879F9', dot: '#C026D3' }
    },
    other: {
      id: 'other',
      label: 'Other',
      defaultDressCode: '',
      theme: { id: 'neutral', bg: '#F5F0E6', text: '#4A3525', border: '#D6C4A8', dot: '#B8862B' }
    }
  };

  var EVENT_TYPE_LIST = [
    ['haldi', 'Haldi'],
    ['mehendi', 'Mehendi'],
    ['sangeet', 'Sangeet'],
    ['engagement', 'Engagement'],
    ['cocktail', 'Cocktail'],
    ['wedding', 'Wedding'],
    ['reception', 'Reception'],
    ['roka', 'Roka'],
    ['bridal_shower', 'Bridal Shower'],
    ['bachelorette', 'Bachelorette'],
    ['other', 'Other']
  ];

  var STD_PREFIX_EN = /^(son\s+of|daughter\s+of|child\s+of|s\/o|d\/o)\b[:\s,-]*/i;
  var STD_PREFIX_HI = /^(सुपुत्र|सुपुत्री|पुत्र|पुत्री|संतान)\b[:\s,-]*/;
  var STD_SUFFIX_HI = /\s+(की\s+(?:सुपुत्री|पुत्री|संतान)|के\s+(?:सुपुत्र|पुत्र)|सुपुत्री|सुपुत्र|पुत्री|पुत्र|संतान)\s*$/;
  var CUSTOM_REL_RE = /^(grand\s*son|grand\s*daughter|grand\s*child|brother|sister|nephew|niece|ward|cousin|beloved\s+\w+|raised\s+by|blessed\s+by|family\s+of|from\s+the\s+family|parents\s+of|पोता|पोती|नाती|नातिन|भाई|बहन)\b/i;

  function rolePrefix(role, lang) {
    var r = String(role || 'partner').toLowerCase();
    var cfg = WEDDING_ROLES[r] || WEDDING_ROLES.partner;
    return (lang === 'hi' && cfg.prefix.hi) ? cfg.prefix.hi : cfg.prefix.en;
  }

  function roleSuffixHi(role) {
    var r = String(role || 'partner').toLowerCase();
    if (r === 'groom') return 'के सुपुत्र';
    if (r === 'bride') return 'की सुपुत्री';
    return 'की संतान';
  }

  function rolePlaceholder(role) {
    var r = String(role || 'partner').toLowerCase();
    return (WEDDING_ROLES[r] || WEDDING_ROLES.partner).placeholder;
  }

  function hasStandardPrefix(text) {
    var s = String(text || '').trim();
    return STD_PREFIX_EN.test(s) || STD_PREFIX_HI.test(s);
  }

  function stripStandardPrefix(text) {
    var s = String(text || '').trim();
    if (STD_PREFIX_HI.test(s)) return s.replace(STD_PREFIX_HI, '').trim();
    if (STD_PREFIX_EN.test(s)) return s.replace(STD_PREFIX_EN, '').trim();
    return s;
  }

  function formatFamilyLine(parentsText, role, lang) {
    var raw = String(parentsText || '').trim();
    if (!raw) return '';
    var r = String(role || 'partner').toLowerCase();
    if (r !== 'groom' && r !== 'bride') return raw;
    var isHi = lang === 'hi' && /[\u0900-\u097F]/.test(raw);
    if (STD_SUFFIX_HI.test(raw)) {
      var baseHi = raw.replace(STD_SUFFIX_HI, '').trim();
      return baseHi ? (baseHi + ' ' + roleSuffixHi(r)) : rolePrefix(r, 'hi');
    }
    var wantPrefix = rolePrefix(r, isHi ? 'hi' : 'en');
    if (hasStandardPrefix(raw)) {
      var rest = stripStandardPrefix(raw);
      return rest ? (wantPrefix + ' ' + rest) : wantPrefix;
    }
    if (CUSTOM_REL_RE.test(raw)) return raw;
    if (isHi) return raw + ' ' + roleSuffixHi(r);
    return wantPrefix + ' ' + raw;
  }

  function syncRoleFamilyLine(parentsText, newRole, lang) {
    var raw = String(parentsText || '').trim();
    if (!raw) return '';
    var r = String(newRole || 'partner').toLowerCase();
    var isHi = lang === 'hi' && /[\u0900-\u097F]/.test(raw);
    if (STD_SUFFIX_HI.test(raw)) {
      var baseHi = raw.replace(STD_SUFFIX_HI, '').trim();
      return baseHi ? (baseHi + ' ' + roleSuffixHi(r)) : rolePrefix(r, 'hi');
    }
    var wantPrefix = rolePrefix(r, isHi ? 'hi' : 'en');
    if (hasStandardPrefix(raw)) {
      var rest = stripStandardPrefix(raw);
      return rest ? (wantPrefix + ' ' + rest) : wantPrefix;
    }
    if ((r === 'groom' || r === 'bride') && !CUSTOM_REL_RE.test(raw)) {
      return isHi ? (raw + ' ' + roleSuffixHi(r)) : (wantPrefix + ' ' + raw);
    }
    return raw;
  }

  function resolveEventKey(type, name) {
    var t = String(type || '').toLowerCase().trim().replace(/[\s-]+/g, '_');
    if (t === 'mehndi') t = 'mehendi';
    if (t === 'wedding_ceremony') t = 'wedding';
    if (t && t !== 'other' && WEDDING_EVENTS[t]) return t;
    var n = String(name || '').toLowerCase().trim();
    if (!n) return WEDDING_EVENTS[t] ? t : 'other';
    if (/\bhaldi\b|mangala\s*snanam|pithi|nalangu|tel\s*baan|gaye\s*holud/i.test(n)) return 'haldi';
    if (/\bmeh[ea]ndi\b/i.test(n)) return 'mehendi';
    if (/\bsangeet\b|garba|dandiya|musical\s*night|qawwali/i.test(n)) return 'sangeet';
    if (/\bengagement\b|ring\s*ceremony|sagai|nischayathartham|gol\s*dhana/i.test(n)) return 'engagement';
    if (/\bcocktail\b/i.test(n)) return 'cocktail';
    if (/\broka\b|tilak|chunni/i.test(n)) return 'roka';
    if (/\bbridal\s*shower\b/i.test(n)) return 'bridal_shower';
    if (/\bbachelorette\b|\bbachelor\b/i.test(n)) return 'bachelorette';
    if (/\bwedding\b|muhurtham|vivaah|pheras|nikah|anand\s*karaj|kalyanam|baraat|shaadi/i.test(n)) return 'wedding';
    if (/\breception\b|walima/i.test(n)) return 'reception';
    return WEDDING_EVENTS[t] ? t : 'other';
  }

  function defaultDressCode(type, name) {
    var key = resolveEventKey(type, name);
    var cfg = WEDDING_EVENTS[key] || WEDDING_EVENTS.other;
    return cfg.defaultDressCode || '';
  }

  var ALL_DEFAULTS = {};
  Object.keys(WEDDING_EVENTS).forEach(function (k) {
    var d = WEDDING_EVENTS[k].defaultDressCode;
    if (d) ALL_DEFAULTS[d.toLowerCase()] = true;
  });

  function isDefaultDressCode(val) {
    var v = String(val || '').trim().toLowerCase();
    return !!ALL_DEFAULTS[v];
  }

  function dressTheme(eventOrType, dressText) {
    var type = '';
    var name = '';
    var dc = String(dressText || '').trim();
    if (eventOrType && typeof eventOrType === 'object') {
      type = eventOrType.type || '';
      name = eventOrType.name || '';
      if (!dc) dc = String(eventOrType.dress_code || eventOrType.dressCode || eventOrType.dress || '').trim();
    } else {
      type = String(eventOrType || '');
    }
    var key = resolveEventKey(type, name);
    var lowerDc = dc.toLowerCase();

    if (!isDefaultDressCode(dc) && lowerDc) {
      if (/\b(black\s*(?:&|and)\s*gold|black\s+tie|tuxedo)\b/.test(lowerDc)) return WEDDING_EVENTS.cocktail.theme;
      if (/\b(yellow|marigold|mustard|sunshine|turmeric|haldi|amber)\b/.test(lowerDc)) return WEDDING_EVENTS.haldi.theme;
      if (/\b(green|emerald|lime|mint|olive|sage|mehendi|henna)\b/.test(lowerDc)) return WEDDING_EVENTS.mehendi.theme;
      if (/\b(purple|lavender|lilac|violet|plum|mauve)\b/.test(lowerDc)) return WEDDING_EVENTS.sangeet.theme;
      if (/\b(pink|blush|rose|coral|peach)\b/.test(lowerDc)) return WEDDING_EVENTS.roka.theme;
      if (/\b(pastel|floral)\b/.test(lowerDc)) return WEDDING_EVENTS.engagement.theme;
      if (/\b(glam|sequin|sparkle|shimmer|metallic|fuchsia|magenta)\b/.test(lowerDc)) return WEDDING_EVENTS.bachelorette.theme;
      if (/\b(red|maroon|crimson|sindoor|kanjeevaram|traditional|festive|ethnic|saree|sherwani)\b/.test(lowerDc)) return WEDDING_EVENTS.wedding.theme;
      if (/\b(formal|navy|blue|indigo|evening\s+chic|gown|suit)\b/.test(lowerDc)) return WEDDING_EVENTS.reception.theme;
    }

    var cfg = WEDDING_EVENTS[key] || WEDDING_EVENTS.other;
    return cfg.theme;
  }

  Kit.wedding = w.ISB_WEDDING = w.ISB_WEDDING || {
    ROLES: WEDDING_ROLES,
    EVENTS: WEDDING_EVENTS,
    EVENT_TYPES: EVENT_TYPE_LIST,
    rolePrefix: rolePrefix,
    rolePlaceholder: rolePlaceholder,
    hasStandardPrefix: hasStandardPrefix,
    stripStandardPrefix: stripStandardPrefix,
    formatFamilyLine: formatFamilyLine,
    syncRoleFamilyLine: syncRoleFamilyLine,
    resolveEventKey: resolveEventKey,
    defaultDressCode: defaultDressCode,
    isDefaultDressCode: isDefaultDressCode,
    dressTheme: dressTheme
  };
  Kit.formatFamilyLine = formatFamilyLine;
  Kit.dressTheme = dressTheme;
  Kit.defaultDressCode = defaultDressCode;

  function ensureDressCss() {
    if (document.getElementById('kit-dress-css')) return;
    var st = document.createElement('style');
    st.id = 'kit-dress-css';
    st.textContent = '.kit-dress-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;font-size:.88em;line-height:1.35;font-weight:600;letter-spacing:.02em;box-shadow:0 1px 3px rgba(0,0,0,.12);max-width:100%;box-sizing:border-box;vertical-align:middle;margin-top:2px}'
      + '.kit-dress-dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex-shrink:0;box-shadow:0 0 0 1px rgba(0,0,0,.15)}'
      + '.kit-dress-label{font-weight:500;opacity:.88}'
      + '.kit-dress-val{font-weight:700}'
      + '.kit-families{text-align:center;margin:14px auto 18px;padding:14px 18px;border-radius:12px;background:rgba(255,252,245,.12);border:1px solid rgba(212,175,55,.35);max-width:440px}'
      + '.kit-families .kit-fam-item{margin:6px 0}'
      + '.kit-families .kit-fam-name{font-weight:700;font-size:1.05em;margin:0}'
      + '.kit-families .kit-fam-par{font-size:.9em;opacity:.92;margin:2px 0 0}'
      + '.kit-families .kit-fam-amp{font-style:italic;opacity:.75;margin:4px 0}';
    (document.head || document.documentElement).appendChild(st);
  }

  /**
   * Builds an accessible, colour-themed dress code badge element using safe textContent only.
   */
  Kit.dressBadge = function (eventOrObj, opts) {
    opts = opts || {};
    ensureDressCss();
    var dc = str(eventOrObj && (eventOrObj.dress_code || eventOrObj.dress || eventOrObj.dressCode));
    if (!dc && typeof eventOrObj === 'string') dc = str(eventOrObj);
    if (!dc) return null;
    var th = dressTheme(eventOrObj, dc);
    var showLabel = opts.showLabel !== false;
    var labelText = opts.labelText != null ? opts.labelText : (Kit.t('dressCode') + ': ');
    var badge = Kit.el('span', {
      class: 'kit-dress-badge' + (opts.cls ? ' ' + opts.cls : ''),
      'data-dress-theme': th.id,
      style: 'background-color:' + th.bg + ';color:' + th.text + ';border:1px solid ' + th.border + ';'
    }, [
      Kit.el('i', { class: 'kit-dress-dot', 'aria-hidden': 'true', style: 'background-color:' + th.dot + ';' }),
      showLabel ? Kit.el('span', { class: 'kit-dress-label', text: labelText }) : null,
      Kit.el('strong', { class: 'kit-dress-val', text: dc })
    ]);
    return badge;
  };

  Kit.enhanceDressAndFamilies = function () {
    var D = Kit.data;
    if (!D) return;
    ensureDressCss();
    // 1. If the template has no #families or [data-f="par1"] element, render .kit-families if parent lines exist
    if ((D.partner1.parents || D.partner2.parents) && !document.getElementById('families') && !document.querySelector('[data-f="par1"]') && !document.querySelector('.kit-families')) {
      var famWrap = Kit.el('div', { class: 'kit-families', id: 'kitFamilies' });
      if (D.partner1.full_name || D.partner1.parents) {
        famWrap.appendChild(Kit.el('div', { class: 'kit-fam-item' }, [
          Kit.el('p', { class: 'kit-fam-name', text: D.partner1.full_name || D.partner1.name }),
          D.partner1.parents ? Kit.el('p', { class: 'kit-fam-par', text: D.partner1.parents }) : null
        ]));
      }
      if ((D.partner1.full_name || D.partner1.parents) && (D.partner2.full_name || D.partner2.parents)) {
        famWrap.appendChild(Kit.el('p', { class: 'kit-fam-amp', text: '&' }));
      }
      if (D.partner2.full_name || D.partner2.parents) {
        famWrap.appendChild(Kit.el('div', { class: 'kit-fam-item' }, [
          Kit.el('p', { class: 'kit-fam-name', text: D.partner2.full_name || D.partner2.name }),
          D.partner2.parents ? Kit.el('p', { class: 'kit-fam-par', text: D.partner2.parents }) : null
        ]));
      }
      var venueCard = document.getElementById('venueCard');
      var venueSec = document.getElementById('venue');
      if (venueCard && venueCard.parentNode) {
        venueCard.parentNode.insertBefore(famWrap, venueCard);
      } else if (venueSec) {
        venueSec.appendChild(famWrap);
      }
    }
  };

  function templateIdOf(d) {
    var id = str(d && d.template);
    if (/^[a-z0-9-]{2,40}$/.test(id)) return id;
    var m = String(document.baseURI || w.location.href).match(/\/templates\/([a-z0-9-]{2,40})\//);
    return m ? m[1] : '';
  }

  Kit.normalize = function (d) {
    d = d || {};
    Kit._template = templateIdOf(d);
    var c = d.couple || {};
    var p1 = c.partner1 || {}, p2 = c.partner2 || {};
    var lang = STR[d.language] ? d.language : 'en';
    var p1Role = p1.role || 'partner';
    var p2Role = p2.role || 'partner';
    var fg = str((d.theme || {}).font_group);
    var out = {
      language: lang,
      theme: { palette: str((d.theme || {}).palette), petals: (d.theme || {}).petals !== false, region: str((d.theme || {}).region) === 'north' ? 'north' : 'south', font_group: fg },
      partner1: { name: str(p1.name) || 'Partner', full_name: str(p1.full_name), parents: formatFamilyLine(str(p1.parents), p1Role, lang), role: p1Role },
      partner2: { name: str(p2.name) || 'Partner', full_name: str(p2.full_name), parents: formatFamilyLine(str(p2.parents), p2Role, lang), role: p2Role },
      blessing: str(d.blessing), blessing_note: str(d.blessing_note), invite_line: str(d.invite_line),
      quote: str(d.quote), hosts: str(d.hosts), hashtag: str(d.hashtag),
      events: [], story: { title: str((d.story || {}).title), items: [] },
      photos: { couple: Kit.asset((d.photos || {}).couple), gallery: [] },
      rsvp: d.rsvp || {}, music: { enabled: !d.music || d.music.enabled !== false }
    };
    if (fg && !document.getElementById('kit-font-group')) {
      var FG_MAP = {
        elegant: { h: '"Playfair Display", Georgia, serif', b: '"DM Sans", system-ui, sans-serif' },
        traditional: { h: '"Cormorant Garamond", Georgia, serif', b: '"DM Sans", system-ui, sans-serif' },
        modern: { h: '"DM Sans", system-ui, sans-serif', b: '"DM Sans", system-ui, sans-serif' },
        decorative: { h: '"Great Vibes", "Playfair Display", Georgia, serif', b: '"DM Sans", system-ui, sans-serif' }
      };
      var fSpec = FG_MAP[fg];
      if (fSpec) {
        var fCss = document.createElement('style');
        fCss.id = 'kit-font-group';
        fCss.textContent = 'h1,h2,.names,.couple-names,.hero-names{font-family:' + fSpec.h + '!important}body{font-family:' + fSpec.b + '}';
        document.head.appendChild(fCss);
      }
    }
    var mono = str(d.monogram);
    out.monogram = mono || (out.partner1.name.charAt(0) + out.partner2.name.charAt(0)).toUpperCase();
    (d.events || []).forEach(function (e, i) {
      if (!e || !(str(e.name) || str(e.date))) return;
      var evType = e.type || 'other';
      var evName = str(e.name) || str(e.type);
      var evDress = str(e.dress_code);
      out.events.push({
        id: evType + '-' + i, type: evType, name: evName, date: str(e.date),
        time: str(e.time), end_time: str(e.end_time), venue: str(e.venue), address: str(e.address), map_url: str(e.map_url),
        description: str(e.description), dress_code: evDress,
        dress_theme: dressTheme({ type: evType, name: evName, dress_code: evDress }, evDress)
      });
    });
    out.events.sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
    out.main = out.events.filter(function (e) { return e.type === 'wedding'; })[0] || out.events[0] || null;
    ((d.story || {}).items || []).forEach(function (s) {
      if (s && (str(s.title) || str(s.text))) out.story.items.push({ title: str(s.title), date_label: str(s.date_label), text: str(s.text), photo: Kit.asset(s.photo) });
    });
    ((d.photos || {}).gallery || []).forEach(function (g) {
      var u = Kit.asset(typeof g === 'string' ? g : g && g.url);
      if (u) out.photos.gallery.push({ url: u, caption: str(g && g.caption) });
    });
    out.rsvp = {
      // Live invites follow the server rule (RSVP open only when switched on); previews default to on.
      enabled: (Kit.meta && Kit.meta.slug) ? out.rsvp.enabled === true : out.rsvp.enabled !== false, whatsapp: str(out.rsvp.whatsapp), phone: str(out.rsvp.phone),
      contact_name: str(out.rsvp.contact_name), deadline: str(out.rsvp.deadline), note: str(out.rsvp.note)
    };
    out.couple = out.partner1.name + ' & ' + out.partner2.name;
    Kit.lang = out.language;
    Kit.data = out;
    return out;
  };

  /** Photo URL. Relative template art is resolved by assets/photo-url.js. uploads/... stay at the site root. */
  Kit.asset = function (u) {
    u = str(u && u.url ? u.url : u);
    if (!u) return '';
    var out = w.resolvePhoto ? w.resolvePhoto(u, Kit._template) : u;
    if (/^uploads\//.test(out)) {
      try { return new URL(out, ROOT).href; } catch (e) { return ROOT + out; }
    }
    return out;
  };

  /** Templates/blocks can register extra labels (never overrides existing ones). */
  Kit.addStrings = function (more) {
    Object.keys(more || {}).forEach(function (l) {
      STR[l] = STR[l] || {};
      Object.keys(more[l]).forEach(function (k) { if (!(k in STR[l])) STR[l][k] = more[l][k]; });
    });
  };

  Kit.t = function (key, vars) {
    var s = (STR[Kit.lang] && STR[Kit.lang][key]) || STR.en[key] || key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] == null ? '' : vars[k]; });
    return s;
  };

  function parseDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : null;
  }
  Kit.parseDate = parseDate;
  Kit.locale = function () { return Kit.lang === 'hi' ? 'hi-IN' : 'en-GB'; };

  Kit.fmtDate = function (iso, opts) {
    var d = parseDate(iso);
    if (!d) return '';
    try { return d.toLocaleDateString(Kit.locale(), opts || { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return iso; }
  };
  Kit.fmtShortDate = function (iso) {
    var d = parseDate(iso);
    if (!d) return '';
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return p(d.getDate()) + ' · ' + p(d.getMonth() + 1) + ' · ' + d.getFullYear();
  };
  Kit.fmtTime = function (hm) {
    var m = /^(\d{2}):(\d{2})$/.exec(hm || '');
    if (!m) return '';
    var h = +m[1], mi = m[2];
    if (Kit.lang === 'hi') {
      try { return new Date(2000, 0, 1, h, +mi).toLocaleTimeString('hi-IN', { hour: 'numeric', minute: '2-digit' }); } catch (e) { /* */ }
    }
    return ((h % 12) || 12) + ':' + mi + ' ' + (h < 12 ? 'AM' : 'PM');
  };
  Kit.fmtTimeRange = function (e) {
    var a = Kit.fmtTime(e.time), b = Kit.fmtTime(e.end_time);
    return a && b ? a + ' – ' + b : (a ? a + (Kit.lang === 'hi' ? ' से' : ' onwards') : '');
  };

  Kit.mapUrl = function (e) {
    if (!e) return '';
    if (e.map_url) return e.map_url;
    var q = [e.venue, e.address].filter(Boolean).join(', ');
    return q ? MAP_SEARCH + encodeURIComponent(q) : '';
  };

  /** data: URL for an .ics file (works in iOS Safari & Android Chrome). */
  Kit.icsUrl = function (e) {
    var d = parseDate(e.date);
    if (!d) return '';
    var ymd = e.date.replace(/-/g, '');
    var t = function (hm) { return hm ? hm.replace(':', '') + '00' : ''; };
    var start = e.time ? ymd + 'T' + t(e.time) : ymd;
    var end;
    if (e.time && e.end_time) end = ymd + 'T' + t(e.end_time);
    else if (e.time) { var h = Math.min(23, +e.time.slice(0, 2) + 3); end = ymd + 'T' + (h < 10 ? '0' : '') + h + e.time.slice(3) + '00'; }
    var esc = function (s) { return String(s || '').replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n'); };
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Siva & Kavya Wedding//EN', 'BEGIN:VEVENT',
      'UID:' + ymd + '-' + Math.random().toString(36).slice(2) + '@invite',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      (e.time ? 'DTSTART:' : 'DTSTART;VALUE=DATE:') + start];
    if (end) lines.push('DTEND:' + end);
    lines.push('SUMMARY:' + esc(e.name + ' · ' + (Kit.data ? Kit.data.couple : 'Siva & Kavya')),
      'LOCATION:' + esc([e.venue, e.address].filter(Boolean).join(', ')),
      'DESCRIPTION:' + esc(e.description || 'Wedding celebration of Siva & Kavya'), 'END:VEVENT', 'END:VCALENDAR');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
  };

  /** Shared Google Calendar event metadata + IST timing builder. */
  function calEventInfo(e) {
    var d = parseDate(e && e.date);
    if (!d) return null;
    var ymd = e.date.replace(/-/g, '');
    var t = function (hm) { return hm ? hm.replace(':', '') + '00' : ''; };
    var start = e.time ? ymd + 'T' + t(e.time) : ymd;
    var end;
    if (e.time && e.end_time) end = ymd + 'T' + t(e.end_time);
    else if (e.time) { var h = Math.min(23, +e.time.slice(0, 2) + 3); end = ymd + 'T' + (h < 10 ? '0' : '') + h + e.time.slice(3) + '00'; }
    else end = ymd;
    var coupleName = (Kit.data && Kit.data.couple) ? Kit.data.couple : 'Siva & Kavya';
    var evName = e.name || 'Wedding Celebration';
    var title = evName + ' · ' + coupleName;
    var loc = [e.venue, e.address].filter(Boolean).join(', ');
    var details = (e.description ? e.description + '\n\n' : '') + 'Wedding celebration of ' + coupleName + (e.venue ? ' at ' + e.venue : '');
    var beginMs = e.time ? Date.parse(e.date + 'T' + e.time + ':00+05:30') : Date.parse(e.date + 'T00:00:00+05:30');
    var endMs = (e.time && e.end_time)
      ? Date.parse(e.date + 'T' + e.end_time + ':00+05:30')
      : (e.time ? beginMs + 3 * 60 * 60 * 1000 : beginMs + 24 * 60 * 60 * 1000);
    if (endMs < beginMs) endMs += 24 * 60 * 60 * 1000;
    return {
      start: start, end: end, hasTime: !!e.time,
      beginMs: beginMs, endMs: endMs,
      title: title, loc: loc, details: details
    };
  }

  /** Direct Google Calendar web URL (also supports iOS/Android App Links & web fallback). */
  Kit.googleCalUrl = function (e) {
    var info = calEventInfo(e);
    if (!info) return '';
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + encodeURIComponent(info.title)
      + '&dates=' + info.start + '/' + info.end
      + (info.hasTime ? '&ctz=Asia%2FKolkata' : '')
      + '&location=' + encodeURIComponent(info.loc)
      + '&details=' + encodeURIComponent(info.details);
  };

  /** Android Intent URI opening the Google Calendar app directly, with web fallback if not installed. */
  Kit.googleCalAndroidIntentUrl = function (e) {
    var info = calEventInfo(e);
    var webUrl = Kit.googleCalUrl(e);
    if (!info || !webUrl || isNaN(info.beginMs) || isNaN(info.endMs)) return webUrl;
    var parts = [
      'intent:#Intent',
      'action=android.intent.action.INSERT',
      'type=vnd.android.cursor.item/event',
      'package=com.google.android.calendar',
      'l.beginTime=' + info.beginMs,
      'l.endTime=' + info.endMs
    ];
    if (!info.hasTime) parts.push('B.allDay=true');
    parts.push(
      'S.title=' + encodeURIComponent(info.title),
      'S.eventLocation=' + encodeURIComponent(info.loc),
      'S.description=' + encodeURIComponent(info.details),
      'S.browser_fallback_url=' + encodeURIComponent(webUrl),
      'end'
    );
    return parts.join(';');
  };

  /** Milliseconds until an event starts (viewer's local clock). */
  Kit.msUntil = function (e) {
    var d = parseDate(e && e.date);
    if (!d) return NaN;
    var hm = /^(\d{2}):(\d{2})$/.exec(e.time || '') || [0, 9, 0];
    d.setHours(+hm[1], +hm[2], 0, 0);
    return d.getTime() - Date.now();
  };

  Kit.waUrl = function (number, text) {
    var n = String(number || '').replace(/[^\d]/g, '');
    return 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '');
  };
  Kit.telUrl = function (number) { return 'tel:' + String(number || '').replace(/[^\d+]/g, ''); };

  /**
   * End-credits helper. Fills every [data-f="parent"] link; hides its [data-credit] wrapper when unset.
   */
  Kit.applyCredit = function () {
    var m = Kit.meta || {};
    var name = m.parent_name != null ? String(m.parent_name) : '';
    var url = m.parent_url != null ? String(m.parent_url) : '';
    [].forEach.call(document.querySelectorAll('[data-f="parent"]'), function (a) {
      a.textContent = name;
      if (/^https?:\/\//.test(url)) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } else a.removeAttribute('href');
    });
    [].forEach.call(document.querySelectorAll('[data-credit]'), function (n) { n.hidden = !name; });
  };

  /** Save an RSVP to the backend (live invites only). Resolves {ok, demo?}. */
  Kit.sendRsvp = function (payload) {
    if (!Kit.isLive) return new Promise(function (res) { setTimeout(function () { res({ ok: true, demo: true }); }, 500); });
    payload.slug = Kit.meta.slug;
    if (Kit.guest) { payload.guest_token = Kit.guest.token; payload.name = Kit.guest.name; }
    return fetch(Kit.meta.api + '?a=rsvp', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); });
  };

  /** Simple looping background music with a toggle. Starts only after a user tap (iOS rule). */
  Kit.music = function (src) {
    var a = new Audio();
    a.src = src; a.loop = true; a.preload = 'none'; a.volume = 0.55;
    var api = {
      el: a, playing: false,
      play: function () { var p = a.play(); api.playing = true; if (p && p.catch) p.catch(function () { api.playing = false; api.onchange && api.onchange(); }); api.onchange && api.onchange(); },
      pause: function () { a.pause(); api.playing = false; api.onchange && api.onchange(); },
      toggle: function () { api.playing ? api.pause() : api.play(); }
    };
    document.addEventListener('visibilitychange', function () { if (document.hidden && api.playing) { a.pause(); api._resume = true; } else if (!document.hidden && api._resume) { api._resume = false; a.play().catch(function () { }); } });
    return api;
  };

  /** Tiny safe DOM builder: text is always set with textContent. */
  Kit.el = function (tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) { if (c != null && c !== false) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  };

  Kit.vibrate = function (p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* */ } };
  Kit.reducedMotion = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /**
   * Copy protection on every invite page (live, personal links and previews):
   *  - no context menu / long-press "save image" / drag on pictures (form fields keep their menu
   *    and text selection, so RSVP inputs, paste and screen readers work as before);
   *  - each <img> is painted as its own CSS background behind a same-size transparent placeholder,
   *    so "Save image" / drag gets a blank file; layout, alt text and object-fit stay the same;
   *  - the server-side watermark (window.INVITE_PROTECT.mark) is put back if someone removes it.
   */
  Kit.protect = function () {
    var d = document;
    if (Kit._protected) return; Kit._protected = true;
    var css = d.createElement('style');
    css.textContent = 'img,svg image,picture{-webkit-touch-callout:none;-webkit-user-drag:none;user-select:none;-webkit-user-select:none}' +
      'body{-webkit-touch-callout:none}' +
      'input,textarea,select,[contenteditable],[contenteditable] *{-webkit-touch-callout:default;user-select:text;-webkit-user-select:text}' +
      '@media print{#cover,.audio-fab,.music-btn,.kit-music-fab,.rsvp-form,button,.btn{display:none!important}.event-card,.event,.card{break-inside:avoid;page-break-inside:avoid}}';
    (d.head || d.documentElement).appendChild(css);
    var field = function (t) { return t && t.closest && t.closest('input,textarea,select,[contenteditable]'); };
    d.addEventListener('contextmenu', function (e) { if (!field(e.target)) e.preventDefault(); });
    d.addEventListener('dragstart', function (e) { if (!field(e.target)) e.preventDefault(); });
    var PH = 'data:image/svg+xml;charset=utf-8,';
    var shield = function (img) {
      if (!img || img.tagName !== 'IMG') return;
      img.setAttribute('draggable', 'false');
      var src = img.currentSrc || img.getAttribute('src') || '';
      if (!src || src.indexOf('data:') === 0) return;
      if (!img.complete || !img.naturalWidth) { if (!img._kitWait) { img._kitWait = 1; img.addEventListener('load', function () { img._kitWait = 0; shield(img); }, { once: true }); } return; }
      var cs = w.getComputedStyle(img), fit = cs.objectFit;
      img.style.backgroundImage = 'url("' + (img.currentSrc || img.src).replace(/"/g, '%22') + '")';
      img.style.backgroundSize = fit === 'cover' ? 'cover' : (fit === 'contain' || fit === 'scale-down') ? 'contain' : fit === 'none' ? 'auto' : '100% 100%';
      img.style.backgroundPosition = cs.objectPosition || '50% 50%';
      img.style.backgroundRepeat = 'no-repeat';
      img.style.backgroundOrigin = 'content-box'; img.style.backgroundClip = 'content-box';
      img.removeAttribute('srcset'); img.removeAttribute('sizes');
      img.src = PH + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + img.naturalWidth + '" height="' + img.naturalHeight + '"/>');
    };
    var all = function (root) { [].forEach.call((root || d).querySelectorAll ? (root || d).querySelectorAll('img') : [], shield); };
    var mark = w.INVITE_PROTECT && w.INVITE_PROTECT.mark ? d.querySelector('[data-kit-mark]') : null;
    var markCopy = mark ? mark.cloneNode(true) : null;
    all(d);
    if (!w.MutationObserver) return;
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'attributes') {
          var t = m.target;
          if (t.tagName === 'IMG' && t.getAttribute('src') && t.getAttribute('src').indexOf('data:') !== 0) { t.style.backgroundImage = ''; shield(t); }
          return;
        }
        [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) { if (n.tagName === 'IMG') shield(n); else all(n); } });
      });
    }).observe(d.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset'] });
    if (!markCopy) return;
    var guard = new MutationObserver(function () {
      if (!mark.isConnected) { mark = markCopy.cloneNode(true); d.body.appendChild(mark); guard.observe(mark, { attributes: true }); }
      if (mark.getAttribute('style') !== markCopy.getAttribute('style')) mark.setAttribute('style', markCopy.getAttribute('style'));
      if (mark.hidden) mark.hidden = false;
    });
    guard.observe(d.body, { childList: true }); guard.observe(mark, { attributes: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', Kit.protect); else setTimeout(Kit.protect, 0);

  w.InviteKit = Kit;
})(window);
