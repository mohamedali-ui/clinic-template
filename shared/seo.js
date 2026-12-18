/* ============================================================
   shared/seo.js
   بياخد العنوان والوصف وبيانات جوجل من ملف الإعدادات،
   وبيحط ألوان العيادة والخط قبل ما الصفحة ترسم.
   مش محتاج تعدّل فيه حاجة.
   ============================================================ */
(function () {
  'use strict';
  var C = window.CLINIC || {};
  var t = C.theme || {};
  var root = document.documentElement;

  /* ١) الاتجاه واللغة */
  root.setAttribute('lang', C.lang || 'ar');
  root.setAttribute('dir', C.dir || 'rtl');

  /* ٢) الألوان والخط — كلها متغيّرات CSS */
  var vars = {
    blue: '--blue', blueDark: '--blue-d', blueSoft: '--blue-soft',
    sky: '--sky', skySoft: '--sky-soft', ink: '--ink', muted: '--muted',
    bg: '--bg', bg2: '--bg-2', bg3: '--bg-3', line: '--line',
    gold: '--gold', font: '--font', radius: '--r'
  };
  Object.keys(vars).forEach(function (k) {
    if (t[k]) root.style.setProperty(vars[k], t[k]);
  });

  /* ٣) العنوان والوصف */
  var seo = C.seo || {};
  var title = seo.title || C.name || '';
  var desc = seo.description || '';
  document.title = title;

  function meta(attr, name, content) {
    if (!content) return;
    var m = document.querySelector('meta[' + attr + '="' + name + '"]');
    if (!m) {
      m = document.createElement('meta');
      m.setAttribute(attr, name);
      document.head.appendChild(m);
    }
    m.setAttribute('content', content);
  }

  meta('name', 'description', desc);
  meta('name', 'theme-color', t.blue || '#0f7aa8');
  meta('property', 'og:type', 'website');
  meta('property', 'og:locale', C.lang === 'en' ? 'en_US' : 'ar_EG');
  meta('property', 'og:site_name', C.name);
  meta('property', 'og:title', title);
  meta('property', 'og:description', desc);
  meta('property', 'og:url', seo.canonical);
  meta('property', 'og:image', seo.ogImage);
  meta('name', 'twitter:card', 'summary_large_image');

  if (seo.canonical) {
    var link = document.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = seo.canonical;
  }
  if (seo.favicon) {
    var fav = document.querySelector('link[rel="icon"]');
    if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
    fav.href = seo.favicon;
  }

  /* ٤) بيانات جوجل (LocalBusiness) — كل عيادة بتتعرف كبيزنس لوحده */
  var schema = {
    '@context': 'https://schema.org',
    '@type': seo.schemaType || 'MedicalClinic',
    name: C.name,
    alternateName: C.nameEn,
    description: desc,
    url: seo.canonical,
    image: seo.ogImage,
    telephone: C.phoneIntl,
    priceRange: seo.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: C.street || C.address,
      addressLocality: C.city,
      addressRegion: C.region,
      addressCountry: C.country || 'EG'
    }
  };
  if (C.hoursSchema && C.hoursSchema.length) {
    schema.openingHoursSpecification = C.hoursSchema.map(function (h) {
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes
      };
    });
  }
  if (seo.lat && seo.lng) {
    schema.geo = { '@type': 'GeoCoordinates', latitude: seo.lat, longitude: seo.lng };
  }
  if (C.mapUrl) schema.hasMap = C.mapUrl;
  if (C.whatsapp) schema.sameAs = ['https://wa.me/' + String(C.whatsapp).replace(/[^0-9]/g, '')];

  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(schema);
  document.head.appendChild(s);
})();
