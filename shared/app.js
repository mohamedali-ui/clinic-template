/* ============================================================
   shared/app.js
   بيرسم صفحة العيادة كلها من ملف الإعدادات:
   clinics/<اسم العيادة>/config.js
   مفيش هنا أي اسم أو رقم أو نص خاص بعيادة معيّنة.
   ============================================================ */
(function () {
  'use strict';

  var C = window.CLINIC;
  var app = document.getElementById('app');
  if (!app) return;

  if (!C) {
    app.innerHTML = '<div style="padding:56px 24px;text-align:center;font:16px/1.9 system-ui,sans-serif">' +
      'مفيش ملف إعدادات في الفولدر ده.<br>لازم يكون فيه ملف اسمه <b>config.js</b> جنب <b>index.html</b>.</div>';
    return;
  }

  /* ---------- أيقونات ---------- */
  var P = {
    tooth: '<path d="M12 3.2c-2 0-2.8 1-4.2 1C6.3 4.2 4.4 5.6 4.4 8.2c0 2.4 1 3.9 1.5 6 .4 1.7.2 6 2.2 6 1.7 0 1.3-3.2 2.3-4.7.5-.7 2.7-.7 3.2 0 1 1.5.6 4.7 2.3 4.7 2 0 1.8-4.3 2.2-6 .5-2.1 1.5-3.6 1.5-6 0-2.6-1.9-4-3.4-4-1.4 0-2.2-1-4.2-1Z"/>',
    sparkle: '<path d="M12 3l1.7 4.6L18.3 9l-4.6 1.4L12 15l-1.7-4.6L5.7 9l4.6-1.4L12 3Z"/><path d="M18.5 15.5l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1Z"/>',
    drop: '<path d="M12 3.4c3 3.6 5.4 6.4 5.4 9.4a5.4 5.4 0 1 1-10.8 0c0-3 2.4-5.8 5.4-9.4Z"/><path d="M9.6 13.6a2.6 2.6 0 0 0 2.4 2.6"/>',
    braces: '<path d="M8 3.5h8M8 20.5h8M9.5 3.5v3.2c0 1.6-.9 2.3-1.9 2.9 1 .6 1.9 1.3 1.9 2.9v3c0 1.6.9 2.3 1.9 2.9M14.5 3.5v3.2c0 1.6.9 2.3 1.9 2.9-1 .6-1.9 1.3-1.9 2.9v3c0 1.6-.9 2.3-1.9 2.9"/>',
    implant: '<path d="M6.6 3.4h10.8l-1.4 5.2H8z"/><path d="M12 8.6V21"/><path d="M9.4 11.6h5.2M9.7 14.4h4.6M10 17.2h4"/>',
    crown: '<path d="M4 9.5 6.5 5l3 3.2L12 4l2.5 4.2 3-3.2L20 9.5l-1.4 9.8H5.4L4 9.5Z"/><path d="M8.6 19.3v1.9M15.4 19.3v1.9"/>',
    doc: '<path d="M7 3.5h6.5L19 9v11.5H7z"/><path d="M13.5 3.5V9H19"/><path d="M10 13h6M10 16.5h4"/>',
    person: '<circle cx="12" cy="9" r="4"/><path d="M4.5 21c.6-3.8 3.6-6 7.5-6s6.9 2.2 7.5 6"/>',
    face: '<circle cx="12" cy="9" r="4"/><path d="M4.5 21c.6-3.8 3.6-6 7.5-6s6.9 2.2 7.5 6"/><path d="M9.4 8.2h.01M14.6 8.2h.01M10.4 11c1 .7 2.2.7 3.2 0"/>',
    heart: '<path d="M20 8.6a4.6 4.6 0 0 0-8-2.9 4.6 4.6 0 0 0-8 2.9c0 4.1 4.7 7.4 8 10.2 3.3-2.8 8-6.1 8-10.2Z"/><path d="M8.6 9.4h6.8"/>',
    clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3 1.8"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v3.5M16 3v3.5"/>',
    pin: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
    phone: '<path d="M7.5 3.5h2.2l1.4 3.6-1.9 1.3a11.5 11.5 0 0 0 5.9 5.9l1.3-1.9 3.6 1.4v2.2a2.5 2.5 0 0 1-2.7 2.5C10.6 18 6 13.4 5 5.9A2.5 2.5 0 0 1 7.5 3.5Z"/>',
    shield: '<path d="M12 3.4l7 2.6v5.2c0 4.2-3 7.4-7 8.8-4-1.4-7-4.6-7-8.8V6z"/><path d="M9 12l2 2 4-4"/>',
    star: '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8z"/>',
    laser: '<path d="M12 2.6v6M5.6 5.6l3 3M18.4 5.6l-3 3"/><path d="M8 21.4l3-9h2l3 9"/>',
    chat: '<path d="M4 5.5h16v10H9l-5 4z"/>',
    wallet: '<rect x="3.5" y="6" width="17" height="12.5" rx="3"/><path d="M3.5 10h17"/><path d="M16 14.2h1.5"/>',
    baby: '<circle cx="12" cy="9" r="4.2"/><path d="M9.6 8.4h.01M14.4 8.4h.01M10.3 11.4c1.1.8 2.3.8 3.4 0"/><path d="M4.6 20.6c.6-3.6 3.6-5.8 7.4-5.8s6.8 2.2 7.4 5.8"/>'
  };

  function icon(name, size) {
    var p = P[name] || P.tooth;
    return '<span class="ic"><svg width="' + (size || 20) + '" height="' + (size || 20) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg></span>';
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function digits(v) { return String(v || '').replace(/[^0-9]/g, ''); }

  function waUrl(num, msg) {
    var n = digits(num || C.whatsapp);
    if (!n) return '';
    var text = msg || C.whatsappMessage || '';
    return 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function waBtn(label, opts) {
    opts = opts || {};
    var href = waUrl(opts.number, opts.message);
    if (!href) return '';
    return '<a class="btn btn-wa' + (opts.cls ? ' ' + opts.cls : '') + '" href="' + esc(href) +
      '" target="_blank" rel="noopener"' + (opts.style ? ' style="' + opts.style + '"' : '') + '>' + esc(label) + '</a>';
  }

  function phoneHref() { return 'tel:' + String(C.phoneIntl || C.phone || '').replace(/\s/g, ''); }

  /* ---------- قوايم ---------- */
  var about = C.about || {};
  var why = C.why || {};
  var L = {
    aboutCards: about.cards || [],
    services: C.services || [],
    whyCards: why.cards || [],
    steps: C.steps || [],
    team: C.team || [],
    gallery: C.gallery || [],
    faq: C.faq || [],
    hours: C.hours || []
  };

  /* ---------- النافبار ---------- */
  var nav = [];
  if (L.aboutCards.length || about.title) nav.push(['#about', 'عن العيادة']);
  if (L.services.length) nav.push(['#services', 'الخدمات']);
  if (L.whyCards.length) nav.push(['#why', 'ليه إحنا']);
  if (L.team.length) nav.push(['#team', 'الفريق']);
  if (L.gallery.length) nav.push(['#gallery', 'الصور']);
  nav.push(['#contact', 'تواصل']);

  function brand() {
    var logo = C.logo ? '<img class="brand-logo" src="' + esc(C.logo) + '" alt="" width="176" height="47">' : '';
    var text = '<span class="brand-text"><strong>' + esc(C.name) + '</strong>' +
      (C.tagline ? '<small>' + esc(C.tagline) + '</small>' : '') + '</span>';
    return '<a class="brand' + (C.logo ? ' has-logo' : '') + '" href="./">' + logo + text + '</a>';
  }

  var html = '';

  /* ---------- شاشة الافتتاح (لو العيادة حاطة صورة) ---------- */
  if (C.splash) {
    html += '<div class="splash" id="splash" aria-hidden="true"><img src="' + esc(C.splash) + '" alt=""></div>';
  }

  if (C.demoBar) {
    html += '<div class="demo-bar">' + esc(C.demoBar) + '</div>';
  }

  /* ---------- الهيدر ---------- */
  html += '<header class="head"><div class="wrap head-in">' + brand() +
    '<nav class="nav" aria-label="أقسام الموقع">' +
    nav.map(function (n) { return '<a href="' + n[0] + '">' + esc(n[1]) + '</a>'; }).join('') +
    '</nav>' +
    (C.whatsapp ? '<a class="btn btn-blue btn-sm head-cta" href="' + esc(waUrl()) + '" target="_blank" rel="noopener">' + esc(C.bookLabel || 'احجز موعدك') + '</a>' : '') +
    '</div></header>';

  /* ---------- الهيرو ---------- */
  var hero = C.hero || {};
  html += '<main id="main">';
  html += '<section class="hero"><div class="wrap hero-in"><div>' +
    (hero.eyebrow ? '<p class="eyebrow">' + esc(hero.eyebrow) + '</p>' : '') +
    '<h1>' + esc(hero.title || C.name) +
    (hero.titleAccent ? ' <span style="color:var(--blue)">' + esc(hero.titleAccent) + '</span>' : '') + '</h1>' +
    (hero.lead ? '<p class="lead">' + esc(hero.lead) + '</p>' : '') +
    '<div class="hero-cta">' +
    (C.whatsapp ? waBtn(C.bookLabel || 'احجز موعدك') : '') +
    (L.services.length ? '<a class="btn btn-ghost" href="#services">' + esc(hero.secondaryLabel || 'شوف الخدمات') + '</a>' : '') +
    '</div>' +
    (hero.facts && hero.facts.length ? '<ul class="facts">' + hero.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '') +
    '</div>' +
    (hero.image ? '<div class="hero-media reveal"><img src="' + esc(hero.image) + '" width="1440" height="1000" alt="' + esc(hero.imageAlt || C.name) + '" fetchpriority="high" decoding="async">' +
      (hero.imageCaption ? '<span class="imgcap">' + esc(hero.imageCaption) + '</span>' : '') + '</div>' : '') +
    '</div></section>';

  /* ---------- كارت الحجز السريع ---------- */
  if (C.whatsapp) {
    html += '<section class="sec" id="book" style="padding-block:clamp(16px,2.6vw,26px)"><div class="wrap"><div class="quickbook"><div class="hero-card reveal">' +
      '<div class="book-head">' + icon('calendar', 18) + '<h2 class="as-h3">' + esc(C.bookTitle || 'احجز في 30 ثانية') + '</h2></div>' +
      '<p class="hint">' + esc(C.bookHint || 'اضغط على الزرار، والرسالة هتفتح على واتساب الاستقبال جاهزة.') + '</p>' +
      waBtn(C.bookLabel || 'احجز على واتساب', { cls: 'btn-block', style: 'margin-top:14px' }) +
      '<p class="note">' + esc(C.bookNote || 'الطلب مش نهائي غير بعد تأكيد العيادة.') + '</p>' +
      '</div></div></div></section>';
  }

  /* ---------- عن العيادة ---------- */
  if (about.title || L.aboutCards.length) {
    html += '<section class="sec sec-2" id="about"><div class="wrap">' +
      '<div class="sec-head reveal">' +
      (about.eyebrow ? '<p class="eyebrow">' + esc(about.eyebrow) + '</p>' : '') +
      (about.title ? '<h2>' + esc(about.title) + '</h2>' : '') +
      (about.lead ? '<p class="lead">' + esc(about.lead) + '</p>' : '') +
      '</div>';
    if (L.aboutCards.length) {
      html += '<div class="grid-3">' + L.aboutCards.map(function (c) {
        return '<div class="card reveal">' + icon(c.icon) + '<h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></div>';
      }).join('') + '</div>';
    }
    html += '</div></section>';
  }

  /* ---------- الخدمات ---------- */
  if (L.services.length) {
    html += '<section class="sec" id="services"><div class="wrap">' +
      '<div class="sec-head reveal">' +
      '<p class="eyebrow">' + esc(C.servicesEyebrow || 'خدماتنا') + '</p>' +
      '<h2>' + esc(C.servicesTitle || 'الخدمات') + '</h2>' +
      (C.servicesLead ? '<p class="lead">' + esc(C.servicesLead) + '</p>' : '') +
      '</div><div class="grid-3">' + L.services.map(function (s) {
        return '<div class="card reveal">' + icon(s.icon) +
          (s.tag ? '<span class="tag">' + esc(s.tag) + '</span>' : '') +
          '<h3>' + esc(s.name) + '</h3><p>' + esc(s.text) + '</p>' +
          (s.price ? '<span class="price">' + esc(s.price) + '</span>' : '') +
          '</div>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- ليه إحنا ---------- */
  if (L.whyCards.length) {
    html += '<section class="sec sec-2" id="why"><div class="wrap">' +
      '<div class="sec-head reveal">' +
      (why.eyebrow ? '<p class="eyebrow">' + esc(why.eyebrow) + '</p>' : '') +
      (why.title ? '<h2>' + esc(why.title) + '</h2>' : '') +
      (why.lead ? '<p class="lead">' + esc(why.lead) + '</p>' : '') +
      '</div><div class="grid-3">' + L.whyCards.map(function (c) {
        return '<div class="card reveal">' + icon(c.icon) + '<h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></div>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- رحلة المريض ---------- */
  if (L.steps.length) {
    html += '<section class="sec" id="steps"><div class="wrap">' +
      '<div class="sec-head reveal">' +
      '<p class="eyebrow">' + esc(C.stepsEyebrow || 'رحلة المريض') + '</p>' +
      '<h2>' + esc(C.stepsTitle || 'من أول رسالة لحد آخر خطوة') + '</h2>' +
      '</div><div class="steps">' + L.steps.map(function (s) {
        return '<div class="step reveal"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- الفريق ---------- */
  if (L.team.length) {
    html += '<section class="sec sec-2" id="team"><div class="wrap">' +
      '<div class="sec-head reveal">' +
      '<p class="eyebrow">' + esc(C.teamEyebrow || 'الفريق') + '</p>' +
      '<h2>' + esc(C.teamTitle || 'اللي هتقابلهم في العيادة') + '</h2>' +
      '</div><div class="grid-3">' + L.team.map(function (m) {
        return '<div class="card team-card reveal">' +
          (m.photo ? '<div class="who"><img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" loading="lazy" decoding="async"><div><h3>' + esc(m.name) + '</h3><p class="role">' + esc(m.role) + '</p></div></div>'
                   : '<h3>' + esc(m.name) + '</h3><p class="role">' + esc(m.role) + '</p>') +
          (m.note ? '<p>' + esc(m.note) + '</p>' : '') +
          (m.whatsapp ? waBtn('واتساب', { number: m.whatsapp, message: m.message, style: 'margin-top:10px;padding:8px 14px;font-size:.85rem;align-self:flex-start' }) : '') +
          '</div>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- الصور ---------- */
  if (L.gallery.length) {
    html += '<section class="sec" id="gallery"><div class="wrap">' +
      '<div class="sec-head reveal">' +
      '<p class="eyebrow">' + esc(C.galleryEyebrow || 'المكان') + '</p>' +
      '<h2>' + esc(C.galleryTitle || 'شوف المكان قبل ما تيجي') + '</h2>' +
      (C.galleryLead ? '<p class="lead">' + esc(C.galleryLead) + '</p>' : '') +
      '</div><div class="grid-3">' + L.gallery.map(function (g) {
        return '<figure class="galimg reveal"><img src="' + esc(g.src) + '" width="800" height="600" alt="' + esc(g.alt || g.caption || '') + '" loading="lazy" decoding="async">' +
          (g.caption ? '<figcaption>' + esc(g.caption) + '</figcaption>' : '') + '</figure>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- المواعيد والعنوان ---------- */
  html += '<section class="sec sec-2" id="contact"><div class="wrap">' +
    '<div class="sec-head reveal"><p class="eyebrow">' + esc(C.contactEyebrow || 'المواعيد والعنوان') + '</p>' +
    '<h2>' + esc(C.contactTitle || 'تعالى في ميعادك') + '</h2>' +
    (C.contactLead ? '<p class="lead">' + esc(C.contactLead) + '</p>' : '') + '</div>' +
    '<div class="cols2">';

  html += '<div class="hero-card reveal"><div class="book-head">' + icon('clock', 18) + '<h2 class="as-h3">مواعيد العمل</h2></div><ul class="contact-list">' +
    L.hours.map(function (h) {
      return '<li>' + icon('clock') + '<div><b>' + esc(h.days) + '</b><br><span class="muted">' + esc(h.time) + '</span></div></li>';
    }).join('') + '</ul>' +
    (C.hoursNote ? '<p class="note">' + esc(C.hoursNote) + '</p>' : '') + '</div>';

  html += '<div class="hero-card reveal"><div class="book-head">' + icon('pin', 18) + '<h2 class="as-h3">العنوان والتواصل</h2></div><ul class="contact-list">' +
    (C.address ? '<li>' + icon('pin') + '<div>' + esc(C.address) + '</div></li>' : '') +
    (C.phone ? '<li>' + icon('phone') + '<div><a href="' + esc(phoneHref()) + '" class="num">' + esc(C.phone) + '</a></div></li>' : '') +
    (C.whatsapp ? '<li>' + icon('chat') + '<div><a href="' + esc(waUrl()) + '" target="_blank" rel="noopener">واتساب</a></div></li>' : '') +
    (C.mapUrl ? '<li>' + icon('pin') + '<div><a href="' + esc(C.mapUrl) + '" target="_blank" rel="noopener">افتح المكان على الخريطة</a></div></li>' : '') +
    '</ul></div>';

  html += '</div>';

  if (C.mapEmbed) {
    html += '<div class="mapbox reveal"><iframe src="' + esc(C.mapEmbed) + '" loading="lazy" title="خريطة العيادة" referrerpolicy="no-referrer-when-downgrade"></iframe></div>';
  }
  html += '</div></section>';

  /* ---------- الأسئلة ---------- */
  if (L.faq.length) {
    html += '<section class="sec" id="faq"><div class="wrap">' +
      '<div class="sec-head reveal"><p class="eyebrow">' + esc(C.faqEyebrow || 'أسئلة شائعة') + '</p>' +
      '<h2>' + esc(C.faqTitle || 'أسئلة بتتكرر قبل الحجز') + '</h2></div>' +
      '<div class="faq reveal">' + L.faq.map(function (f) {
        return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- بانر تحت ---------- */
  html += '<section class="cta-band"><div class="wrap cta-in"><div>' +
    '<h2>' + esc(C.ctaTitle || 'عندك سؤال قبل ما تحجز؟') + '</h2>' +
    '<p>' + esc(C.ctaText || 'ابعت على واتساب وهنرد عليك في مواعيد العمل.') + '</p></div>' +
    '<div class="cta-actions">' +
    (C.whatsapp ? waBtn(C.bookLabel || 'احجز موعدك') : '') +
    (C.phone ? '<a class="btn btn-ghost" href="' + esc(phoneHref()) + '"><span class="num">' + esc(C.phone) + '</span></a>' : '') +
    '</div></div></section>';

  html += '</main>';

  /* ---------- الفوتر ---------- */
  html += '<footer class="foot"><div class="wrap foot-in"><div>' +
    '<p>' + (C.logoLight ? '<img class="foot-logo" src="' + esc(C.logoLight) + '" alt="' + esc(C.name) + '" width="150" height="40">' : '<b>' + esc(C.name) + '</b>') + '</p>' +
    (C.address ? '<p>' + esc(C.address) + '</p>' : '') +
    L.hours.map(function (h) { return '<p>' + esc(h.days) + ': ' + esc(h.time) + '</p>'; }).join('') +
    '</div><div>' +
    (C.phone ? '<p><a href="' + esc(phoneHref()) + '" class="num">' + esc(C.phone) + '</a></p>' : '') +
    (C.whatsapp ? '<p><a href="' + esc(waUrl()) + '" target="_blank" rel="noopener">واتساب</a></p>' : '') +
    (C.footerNote ? '<p style="margin-top:10px;opacity:.75">' + esc(C.footerNote) + '</p>' : '') +
    '</div></div></footer>';

  /* ---------- زرار واتساب العايم + شريط الموبايل ---------- */
  if (C.whatsapp) {
    html += '<a class="fab" href="' + esc(waUrl()) + '" target="_blank" rel="noopener" aria-label="واتساب">' +
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4M12 22a10 10 0 0 1-5.1-1.4L3 22l1.4-3.8A10 10 0 1 1 12 22Z"/></svg></a>';
    html += '<div class="mbar"><a class="btn btn-blue" href="' + esc(waUrl()) + '" target="_blank" rel="noopener">' + esc(C.bookLabel || 'احجز موعدك') + '</a></div>';
  }

  app.innerHTML = html;

  /* ---------- شاشة الافتتاح: مرة واحدة في الجلسة، ومش بتحبس حد ---------- */
  var sp = document.getElementById('splash');
  if (sp) {
    var removeSplash = function () {
      if (sp.parentNode) sp.parentNode.removeChild(sp);
    };
    var hideSplash = function () {
      if (!sp.parentNode) return;
      sp.className = 'splash out';
      setTimeout(removeSplash, 280);
    };
    var seenSplash = false;
    try { seenSplash = sessionStorage.getItem('clinic_splash') === '1'; } catch (e) {}
    if (seenSplash) {
      removeSplash();
    } else {
      try { sessionStorage.setItem('clinic_splash', '1'); } catch (e) {}
      var noMotion = false;
      try { noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      if (noMotion) {
        removeSplash();
      } else {
        /* لو الصورة باظت، الشاشة تتشال فورًا */
        var spImg = sp.querySelector('img');
        if (spImg) {
          if (spImg.complete && spImg.naturalWidth === 0) removeSplash();
          spImg.addEventListener('error', removeSplash);
        }
        /* سقف زمني ثابت — نفس مدة الديمو الأصلي */
        setTimeout(hideSplash, 620);
        sp.addEventListener('click', hideSplash);
        window.addEventListener('scroll', hideSplash, { passive: true, once: true });
        document.addEventListener('keydown', hideSplash, { once: true });
      }
    }
  }

  /* ---------- حركة الظهور ---------- */
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(els, function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(els, function (e, i) { e.style.transitionDelay = (i % 3) * 60 + 'ms'; io.observe(e); });
  }
})();
