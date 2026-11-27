// Turn on enhancement styles only when JavaScript is available.
document.documentElement.classList.add('js-enabled');

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');

// 1. Mobile menu: update both its visual state and the button's accessible state.
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navLinks.classList.remove('is-open');
}

menuButton.addEventListener('click', () => {
  const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(willOpen));
  navLinks.classList.toggle('is-open', willOpen);
});

navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

// 2. Theme: restore the saved choice, then save each new choice in localStorage.
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const lightIsActive = theme === 'light';
  themeButton.setAttribute('aria-label', `Switch to ${lightIsActive ? 'dark' : 'light'} theme`);
  themeIcon.textContent = lightIsActive ? '☾' : '☼';
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('korra-portfolio-theme');
} catch (error) {
  // The page still works if browser privacy settings disable localStorage.
}
applyTheme(savedTheme === 'light' ? 'light' : 'dark');

themeButton.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem('korra-portfolio-theme', nextTheme);
  } catch (error) {
    // Theme changes apply for this visit even if they cannot be saved.
  }
});

// 3. Typing effect: rotate through a few short role descriptions.
const typedRole = document.querySelector('#typed-role');
const roles = ['Aspiring developer', 'Frontend learner', 'Creative problem solver'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  function typeNextCharacter() {
    if (deleting) {
      characterIndex -= 1;
      typedRole.textContent = roles[roleIndex].slice(0, characterIndex);
      if (characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(typeNextCharacter, 350);
        return;
      }
    } else {
      characterIndex += 1;
      typedRole.textContent = roles[roleIndex].slice(0, characterIndex);
      if (characterIndex === roles[roleIndex].length) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1300);
      return;
      }
    }

    window.setTimeout(typeNextCharacter, deleting ? 45 : 85);
  }

  window.setTimeout(typeNextCharacter, 1500);
}

// 4. Scroll reveal: observe each section and reveal it as it enters the viewport.
const revealItems = document.querySelectorAll('.reveal');
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
}

// 5. Active navigation: mark the section nearest the top reading position.
const trackedSections = [...document.querySelectorAll('main section[id]')]
  .filter((section) => document.querySelector(`.nav-links a[href="#${section.id}"]`));
const sectionLinks = [...navLinks.querySelectorAll('a')];
let scrollTicking = false;

function updateActiveLink() {
  const readingLine = document.querySelector('.site-header').getBoundingClientRect().bottom + 24;
  let activeId = '';

  trackedSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= readingLine) activeId = section.id;
  });

  // At the very bottom, select the last section even if it is shorter than the viewport.
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    activeId = trackedSections[trackedSections.length - 1]?.id || activeId;
  }

  sectionLinks.forEach((link) => {
    if (link.hash === `#${activeId}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollTicking = false;
}

function requestActiveLinkUpdate() {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateActiveLink);
    scrollTicking = true;
  }
}

window.addEventListener('scroll', requestActiveLinkUpdate, { passive: true });
window.addEventListener('resize', requestActiveLinkUpdate);
requestActiveLinkUpdate();

// Keep the footer year current without needing to edit the HTML each year.
document.querySelector('#year').textContent = new Date().getFullYear();
