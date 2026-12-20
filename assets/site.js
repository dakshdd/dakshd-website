'use strict';
(() => {
  const menu = document.getElementById('menuToggle');
  const nav = document.getElementById('navlinks');
  const mobile = window.matchMedia('(max-width: 960px)');
  const setMenu = (open, focus = false) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (focus) menu.focus();
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && mobile.matches) setMenu(false);
  });
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });
  const closeOnResize = () => setMenu(false);
  if (mobile.addEventListener) mobile.addEventListener('change', closeOnResize);
  else if (mobile.addListener) mobile.addListener(closeOnResize);
  document.getElementById('year').textContent = new Date().getFullYear();

  const moduleFilters = document.getElementById('moduleFilters');
  const cards = Array.from(document.querySelectorAll('.module-card'));
  const status = document.getElementById('filterStatus');
  function applyFilter(filter) {
    moduleFilters.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    });
    let count = 0;
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.group === filter;
      card.hidden = !show;
      if (show) count++;
    });
    status.textContent = count + (count === 1 ? ' module' : ' modules') + ' available to explore';
  }
  moduleFilters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (button && moduleFilters.contains(button)) applyFilter(button.dataset.filter);
  });
  applyFilter('all');
  moduleFilters.hidden = false;

  const form = document.getElementById('demoForm');
  const name = document.getElementById('name');
  const phone = document.getElementById('phone');
  const org = document.getElementById('org');
  const type = document.getElementById('type');
  const message = document.getElementById('message');
  const submit = document.getElementById('demoSubmit');
  const demoStatus = document.getElementById('demoStatus');
  const fallback = document.getElementById('whatsappFallback');
  // Module links only preselect a demo; they never grant access to protected software.
  document.querySelectorAll('[data-demo], [data-solution]').forEach((link) => {
    link.addEventListener('click', () => {
      type.value = link.dataset.solution || 'School Management Software';
      const selection = link.dataset.demo;
      if (selection && !message.value.trim()) {
        message.value = 'I would like a demonstration of ' + selection + '.';
      } else if (selection) {
        const addition = 'I would like a demonstration of ' + selection + '.';
        if (!message.value.includes(addition) && message.value.length + addition.length + 2 <= message.maxLength) {
          message.value += '\n\n' + addition;
        }
      }
      demoStatus.hidden = true;
      fallback.removeAttribute('href');
    });
  });
  form.addEventListener('input', () => {
    name.setCustomValidity('');
    phone.setCustomValidity('');
    demoStatus.hidden = true;
    fallback.removeAttribute('href');
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? '' : 'Enter your name.');
    const number = phone.value.trim();
    const digits = number.replace(/\D/g, '');
    phone.setCustomValidity(/^\+?[0-9(). -]+$/.test(number) && digits.length >= 7 && digits.length <= 15
      ? '' : 'Enter a valid phone number, using 7 to 15 digits.');
    if (!form.reportValidity()) return;
    const text = [
      'Hello DAKSH D SOFTWARE, I would like to request a free demo.',
      '',
      'Name: ' + name.value.trim(),
      'Phone: ' + number,
      'School/Company: ' + (org.value.trim() || 'Not provided'),
      'Interested in: ' + type.value,
      'Requirement: ' + (message.value.trim() || 'Not provided')
    ].join('\n');
    fallback.href = 'https://wa.me/919810124820?text=' + encodeURIComponent(text);
    demoStatus.hidden = false;
    // Real anchor preserves an accessible fallback if the browser blocks a new tab.
    fallback.click();
  });
  submit.disabled = false;
})();
