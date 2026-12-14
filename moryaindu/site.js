(function () {
  'use strict';
  var PLACEHOLDER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='600' height='320'><rect width='600' height='320' fill='#eef2f7'/><circle cx='300' cy='118' r='54' fill='none' stroke='#9fb0c2' stroke-width='14'/><circle cx='300' cy='118' r='26' fill='none' stroke='#b9c6d6' stroke-width='10'/><text x='300' y='220' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#7d8da0'>Fastener Image</text></svg>");
  document.querySelectorAll('img').forEach(function (img) { img.addEventListener('error', function () { if (!img.dataset.fb) { img.dataset.fb = '1'; img.src = PLACEHOLDER; } }); });

  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  var navMega = document.querySelector('.nav-mega');
  var megaToggle = navMega && navMega.querySelector('.nav-mega-toggle');
  function closeProductMenu() { if (!navMega || !megaToggle) return; navMega.classList.remove('is-open'); megaToggle.setAttribute('aria-expanded', 'false'); }
  function closeMenu() { if (!hamburger || !navLinks) return; hamburger.classList.remove('open'); navLinks.classList.remove('menu-open'); hamburger.setAttribute('aria-expanded', 'false'); closeProductMenu(); }
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () { var open = navLinks.classList.toggle('menu-open'); hamburger.classList.toggle('open', open); hamburger.setAttribute('aria-expanded', open ? 'true' : 'false'); if (!open) closeProductMenu(); });
    navLinks.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { if (window.matchMedia('(max-width:992px)').matches) closeMenu(); }); });
    document.addEventListener('click', function (e) { if (navLinks.classList.contains('menu-open') && !hamburger.contains(e.target) && !navLinks.contains(e.target)) closeMenu(); });
  }
  if (navMega && megaToggle) {
    megaToggle.addEventListener('click', function () { var open = navMega.classList.toggle('is-open'); megaToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    if (window.matchMedia('(min-width:993px)').matches) {
      navMega.addEventListener('mouseenter', function () { navMega.classList.add('is-open'); megaToggle.setAttribute('aria-expanded', 'true'); });
    }
  }

  var navbar = document.getElementById('navbar');
  var toTop = document.getElementById('toTop');
  if (navbar && toTop) {
    window.addEventListener('scroll', function () { var y = window.scrollY || document.documentElement.scrollTop; navbar.classList.toggle('scrolled', y > 30); toTop.classList.toggle('show', y > 500); }, { passive: true });
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  var filterBtns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.product-card');
  var searchInput = document.getElementById('productSearch');
  var clearBtn = document.getElementById('clearSearch');
  var noResults = document.getElementById('noResults');
  if (searchInput && clearBtn && noResults) {
    var requestedCategory = new URLSearchParams(window.location.search).get('category');
    var validCategories = ['nuts', 'bolts', 'studs', 'fasteners', 'brass', 'packaging', 'tools'];
    var activeFilter = validCategories.indexOf(requestedCategory) !== -1 ? requestedCategory : 'all';
    function applyFilter() { var q = searchInput.value.trim().toLowerCase(); var visible = 0; cards.forEach(function (card) { var cats = (card.dataset.cats || '').split(/\s+/); var name = ((card.dataset.name || '') + ' ' + card.querySelector('h3').textContent).toLowerCase(); var fastenerFilter = activeFilter === 'nuts' && cats.some(function (cat) { return ['nuts','bolts','studs','fasteners'].indexOf(cat) !== -1; }); var show = (activeFilter === 'all' || fastenerFilter || cats.indexOf(activeFilter) !== -1) && (!q || name.indexOf(q) !== -1); card.classList.toggle('hide', !show); if (show) visible++; }); noResults.style.display = visible ? 'none' : 'block'; clearBtn.style.display = q ? 'block' : 'none'; }
    filterBtns.forEach(function (btn) { btn.classList.toggle('active', btn.dataset.filter === activeFilter); });
    applyFilter();
    filterBtns.forEach(function (btn) { btn.addEventListener('click', function () { activeFilter = btn.dataset.filter; filterBtns.forEach(function (item) { item.classList.toggle('active', item === btn); }); applyFilter(); }); });
    searchInput.addEventListener('input', applyFilter); clearBtn.addEventListener('click', function () { searchInput.value = ''; applyFilter(); searchInput.focus(); });
  }

  document.querySelectorAll('.btn-card').forEach(function (btn) { btn.addEventListener('click', function () { window.location.href = 'contact.html?product=' + encodeURIComponent(btn.dataset.enquire || ''); }); });

  if ('IntersectionObserver' in window) { var revealObs = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObs.unobserve(entry.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px 0px' }); document.querySelectorAll('[data-reveal]').forEach(function (el) { revealObs.observe(el); }); } else { document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('visible'); }); }

  document.querySelectorAll('[data-count]').forEach(function (el) { var target = parseInt(el.dataset.count, 10) || 0; var start = null; function step(ts) { if (!start) start = ts; var p = Math.min((ts - start) / 1600, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); } if ('IntersectionObserver' in window) { var obs = new IntersectionObserver(function (entries) { if (entries[0].isIntersecting) { requestAnimationFrame(step); obs.disconnect(); } }); obs.observe(el); } else el.textContent = target; });

  var form = document.getElementById('enquiryForm');
  if (form) {
    var orderNotificationEmail = 'sujalgawade123@gmail.com';
    var fields = { name: document.getElementById('fName'), phone: document.getElementById('fPhone'), email: document.getElementById('fEmail'), product: document.getElementById('fProduct') }, successEl = document.getElementById('formSuccess'), emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var requestedProduct = new URLSearchParams(window.location.search).get('product');
    if (requestedProduct) Array.from(fields.product.options).forEach(function (option) { if (option.textContent === requestedProduct) fields.product.value = requestedProduct; });
    function setError(input, bad) { input.closest('.field').classList.toggle('invalid', bad); }
    function validate() { var ok = true, checks = [fields.name.value.trim().length >= 3, /^\d{7,15}$/.test(fields.phone.value.replace(/\D/g, '')), emailRe.test(fields.email.value.trim()), fields.product.value !== '']; [fields.name, fields.phone, fields.email, fields.product].forEach(function (input, i) { setError(input, !checks[i]); if (!checks[i]) ok = false; }); return ok; }
    Object.keys(fields).forEach(function (key) { fields[key].addEventListener('input', function () { fields[key].closest('.field').classList.remove('invalid'); successEl.classList.remove('show'); }); fields[key].addEventListener('change', function () { fields[key].closest('.field').classList.remove('invalid'); }); });
    form.addEventListener('submit', async function (e) { e.preventDefault(); if (!validate()) { var bad = form.querySelector('.field.invalid input, .field.invalid select'); if (bad) bad.focus(); return; } var submitBtn = form.querySelector('.form-submit'), data = new URLSearchParams(); data.append('name', fields.name.value.trim()); data.append('phone', fields.phone.value.trim()); data.append('email', fields.email.value.trim()); data.append('product', fields.product.value); data.append('message', document.getElementById('fMessage').value.trim()); data.append('notificationEmail', orderNotificationEmail); submitBtn.disabled = true; submitBtn.textContent = 'Sending...'; try { await fetch('https://script.google.com/macros/s/AKfycbyt_AjdMi5_hSZAxEDepIewfBkfY9GetOpv6Gu1TnTRzwbzMDK0gnLDZD4ZdcEffTbgvQ/exec', { method: 'POST', mode: 'no-cors', body: data }); successEl.classList.add('show'); successEl.style.display = 'flex'; form.reset(); submitBtn.disabled = false; submitBtn.textContent = 'Send Enquiry'; setTimeout(function () { successEl.classList.remove('show'); successEl.style.display = 'none'; }, 8000); } catch (error) { console.error('Google Sheet Error:', error); alert('Unable to send enquiry. Please try again.'); submitBtn.disabled = false; submitBtn.textContent = 'Send Enquiry'; } });
  }

  var year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll('.cat-card').forEach(function (card) { var btn = card.querySelector('.cat-toggle'), label = btn && btn.querySelector('span'); function toggle() { var open = card.classList.toggle('open'); if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false'); if (label) label.textContent = open ? 'Hide Details' : 'View Details'; } card.setAttribute('tabindex', '0'); card.setAttribute('role', 'button'); card.addEventListener('click', function (e) { if (!e.target.closest('.cat-toggle')) toggle(); }); if (btn) btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(); }); card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } }); });
})();
