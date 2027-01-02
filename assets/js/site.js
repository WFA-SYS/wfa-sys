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

  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

  // copy email to clipboard
  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (err) {}
    document.body.removeChild(ta);
  }
  var copyBtns = document.querySelectorAll('.copy-btn');
  Array.prototype.forEach.call(copyBtns, function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      var old = btn.getAttribute('data-label') || btn.textContent;
      btn.setAttribute('data-label', old);
      var done = function () {
        btn.textContent = EN ? 'Copied' : 'اتنسخ';
        btn.classList.add('copied');
        setTimeout(function () { btn.textContent = old; btn.classList.remove('copied'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  // send a form to Web3Forms (https://api.web3forms.com/submit)
  function sendForm(form, data, status) {
    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = EN ? 'Sending…' : 'جاري الإرسال…'; }
    if (status) { status.textContent = ''; status.className = 'form-status'; }
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.success) { throw new Error((j && j.message) || 'error'); }
      form.reset();
      if (status) {
        status.textContent = EN ? 'Your message was sent. We will reply during office hours.' : 'وصلتنا رسالتك. هنرد عليك في مواعيد العمل.';
        status.className = 'form-status ok';
      }
    }).catch(function () {
      if (status) {
        status.textContent = EN ? 'The message could not be sent. Please email us directly at wfa.sys.solutions@gmail.com.' : 'الرسالة ما اتبعتتش. ابعت لنا على wfa.sys.solutions@gmail.com مباشرة.';
        status.className = 'form-status err';
      }
    }).then(function () {
      if (btn) { btn.disabled = false; btn.textContent = label; }
    });
  }

  // contact form -> Web3Forms
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = get('name'), company = get('company'), phone = get('phone'),
          topic = get('topic'), msg = get('msg');
      if (!name || !msg) {
        alert(EN ? 'Please add at least your name and a message.' : 'اكتب الاسم والرسالة على الأقل.');
        return;
      }
      var data = new FormData();
      data.append('access_key', form.querySelector('input[name="access_key"]').value);
      data.append('subject', (EN ? 'Website enquiry — ' : 'استفسار من الموقع — ') + (topic || '') + (name ? ' — ' + name : ''));
      data.append('from_name', 'WFA-SYS Website');
      data.append('name', name);
      data.append('company', company || '-');
      data.append('phone', phone || '-');
      data.append('topic', topic);
      data.append('message', msg);
      sendForm(form, data, document.getElementById('contact-status'));
    });
  }

  // booking form -> Web3Forms
  var book = document.getElementById('book-form');
  if (book) {
    book.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = get('b-name'), phone = get('b-phone'), time = get('b-time');
      if (!name || !phone) {
        alert(EN ? 'Please add your name and mobile number.' : 'اكتب الاسم ورقم الموبايل.');
        return;
      }
      var data = new FormData();
      data.append('access_key', book.querySelector('input[name="access_key"]').value);
      data.append('subject', (EN ? '15-minute call request — ' : 'طلب مكالمة ١٥ دقيقة — ') + name);
      data.append('from_name', 'WFA-SYS Website');
      data.append('name', name);
      data.append('mobile', phone);
      data.append('best_time', time || '-');
      data.append('message', (EN ? '15-minute call request' : 'طلب مكالمة ١٥ دقيقة') + '\n' + (EN ? 'Name: ' : 'الاسم: ') + name + '\n' + (EN ? 'Mobile: ' : 'الموبايل: ') + phone + '\n' + (EN ? 'Best time: ' : 'الوقت المناسب: ') + (time || '-'));
      sendForm(book, data, document.getElementById('book-status'));
    });
  }
})();
