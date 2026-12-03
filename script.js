// STASIS STUDIO site interactions
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const tabs = [...document.querySelectorAll('.tab')];
const panels = [...document.querySelectorAll('.package-panel')];
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => {
    const active = t === tab;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  panels.forEach(panel => {
    const active = panel.dataset.panel === tab.dataset.tab;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
}));

const ratesToggle = document.querySelector('.rates-toggle');
const ratesContent = document.querySelector('.rates-content');
ratesToggle?.addEventListener('click', () => {
  const open = ratesToggle.getAttribute('aria-expanded') !== 'true';
  ratesToggle.setAttribute('aria-expanded', String(open));
  ratesContent.hidden = !open;
  ratesToggle.querySelector('span').textContent = open ? '－' : '＋';
});

const packageSelect = document.querySelector('#package-select');
document.querySelectorAll('[data-package]').forEach(link => {
  link.addEventListener('click', () => {
    const name = link.dataset.package;
    if (packageSelect) {
      const option = [...packageSelect.options].find(o => o.text.toLowerCase().startsWith(name.toLowerCase()));
      if (option) packageSelect.value = option.value;
      else packageSelect.value = 'Custom / not listed';
    }
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Add your Cal.com booking URL here after creating your free account.
// Example: const CALCOM_URL = 'https://cal.com/your-handle/intro-call';
const CALCOM_URL = 'https://cal.com/s-tripathi-mrqjot/15min';
if (CALCOM_URL) {
  const bookingLink = document.querySelector('#booking-link');
  bookingLink.href = CALCOM_URL;
  bookingLink.target = '_blank';
  bookingLink.rel = 'noopener';
  document.querySelector('#booking-note').textContent = 'Choose an available consultation slot. Your connected calendar checks for conflicts.';
}
