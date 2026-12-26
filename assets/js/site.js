// WFA-SYS site scripts
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  // mobile nav
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // contact form -> mailto (no backend, nothing stored)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = get('name'), company = get('company'), phone = get('phone'),
          topic = get('topic'), msg = get('msg');
      var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
      if (!name || !msg) {
        alert(EN ? 'Please add at least your name and a message.' : 'اكتب الاسم والرسالة على الأقل.');
        return;
      }
      var body = (EN
        ? ['Name: ' + name, 'Company: ' + (company || '-'), 'Phone: ' + (phone || '-'),
           'Topic: ' + topic, '', msg]
        : ['الاسم: ' + name, 'الشركة: ' + (company || '-'), 'الهاتف: ' + (phone || '-'),
           'الموضوع: ' + topic, '', msg]).join('\n');
      var href = 'mailto:wfa.sys.solutions@gmail.com'
        + '?subject=' + encodeURIComponent((EN ? 'Website enquiry — ' : 'استفسار من الموقع — ') + (topic || '') + (name ? ' — ' + name : ''))
        + '&body=' + encodeURIComponent(body);
      window.location.href = href;
    });
  }

  // booking form -> mailto (free 15-minute call, nothing stored)
  var book = document.getElementById('book-form');
  if (book) {
    book.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = get('b-name'), phone = get('b-phone'), time = get('b-time');
      var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
      if (!name || !phone) {
        alert(EN ? 'Please add your name and mobile number.' : 'اكتب الاسم ورقم الموبايل.');
        return;
      }
      var body = (EN
        ? ['15-minute call request', '', 'Name: ' + name, 'Mobile: ' + phone,
           'Best time: ' + (time || '-')]
        : ['طلب مكالمة ١٥ دقيقة', '', 'الاسم: ' + name, 'الموبايل: ' + phone,
           'الوقت المناسب: ' + (time || '-')]).join('\n');
      var href = 'mailto:wfa.sys.solutions@gmail.com'
        + '?subject=' + encodeURIComponent((EN ? '15-minute call request — ' : 'طلب مكالمة ١٥ دقيقة — ') + name)
        + '&body=' + encodeURIComponent(body);
      window.location.href = href;
    });
  }
})();
