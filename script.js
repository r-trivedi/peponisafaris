// ---- Shared header and footer: edit the nav links here and every page updates ----
const NAV = [
  ['index.html', 'Home'],
  ['about.html', 'About'],
  ['peponi-safari.html', 'The Peponi Safari'],
  ['the-mara.html', 'The Mara'],
  ['photography-experience.html', 'Photography Experience'],
  ['faq.html', 'FAQs'],
  ['contact-us.html', 'Contact Us'],
];
const strip = (s) => s.replace('.html', '');
const current = strip(location.pathname.split('/').pop() || 'index');

document.body.insertAdjacentHTML('afterbegin', `
  <header class="site-header">
    <div class="bar">
      <a class="logo" href="index.html" aria-label="Peponi Safaris, home"><img src="images/logo.webp" alt="Peponi Safaris"></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span></span><span></span><span></span></button>
      <nav id="site-nav" aria-label="Main">
        ${NAV.map(([href, label]) => `<a href="${href}"${strip(href) === current ? ' aria-current="page"' : ''}>${label}</a>`).join('\n        ')}
      </nav>
    </div>
  </header>`);

document.body.insertAdjacentHTML('beforeend', `
  <footer class="site-footer">
    <div><strong>Peponi Safaris</strong><p><em>Boutique, personally hosted safaris in Kenya</em></p></div>
    <div><p>Perth, Western Australia<br>Westlands, Nairobi, Kenya</p><p><a href="mailto:info@peponisafaris.com.au">info@peponisafaris.com.au</a></p></div>
    <div>
      <p>Follow the journey</p>
      <p class="social">
        <a href="https://www.instagram.com/peponisafaris/" aria-label="Instagram"><img src="images/instagram.png" alt=""></a>
        <a href="https://www.facebook.com/profile.php?id=61587239645487" aria-label="Facebook"><img src="images/facebook.png" alt=""></a>
      </p>
    </div>
    <p class="copyright">© Peponi Safaris 2027</p>
  </footer>`);

// ---- Nav shrinks into a rounded bar once scrolled ----
const header = document.querySelector('.site-header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

// ---- Fade sections in and out as they enter and leave the screen ----
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach((el) => observer.observe(el));
} else {
  items.forEach((el) => el.classList.add('is-visible'));
}

// ---- Hamburger menu (mobile) ----
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.getElementById('site-nav');
const setMenu = (open) => {
  menuToggle.setAttribute('aria-expanded', String(open));
  siteNav.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
};
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
siteNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 60.01rem)').addEventListener('change', () => setMenu(false));

// ---- Placeholder guide form: shows a message but does not send the details anywhere yet ----
const guideForm = document.getElementById('guide-form');
if (guideForm) {
  guideForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = guideForm.elements['first-name'].value.trim();
    guideForm.querySelector('.form-status').textContent = `Thanks, ${name}. Your Safari Guide is on its way.`;
    guideForm.reset();
  });
}

// ---- Subtle parallax: hero image drifts slower than the page; the banner drifts as it passes ----
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroEl = document.querySelector('.hero');
const heroImg = heroEl && heroEl.querySelector('img');
const bannerImgs = document.querySelectorAll('.banner');
let ticking = false;
const parallax = () => {
  ticking = false;
  if (heroImg) {
    const y = Math.min(window.scrollY, heroEl.offsetHeight) * 0.15; // 0.15 = strength
    heroImg.style.transform = `translate3d(0, ${y}px, 0)`;
  }
  bannerImgs.forEach((img) => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < window.innerHeight) {
      const p = r.top + r.height / 2 - window.innerHeight / 2;
      img.style.transform = `translate3d(0, ${-p * 0.08}px, 0)`;
    }
  });
};
if (!reduceMotion && (heroImg || bannerImgs.length)) {
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
  window.addEventListener('resize', parallax);
  parallax();
}

// ---- Placeholder enquiry form: shows a message but does not send anything yet ----
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.elements['name'].value.trim();
    contactForm.querySelector('.form-status').textContent = `Thanks, ${name}. We’ll be in touch soon.`;
    contactForm.reset();
  });
}
