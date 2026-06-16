document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('button[aria-label="Menu"]');
  const navDrawer = document.getElementById('nav-drawer');
  const navOverlay = document.getElementById('nav-overlay');
  const navLinks = document.querySelectorAll('.nav-drawer__link');

  if (!menuBtn || !navDrawer || !navOverlay) return;

  function openDrawer() {
    navDrawer.setAttribute('aria-hidden', 'false');
    navDrawer.classList.add('nav-drawer--open');
    navOverlay.classList.add('nav-overlay--open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    navDrawer.setAttribute('aria-hidden', 'true');
    navDrawer.classList.remove('nav-drawer--open');
    navOverlay.classList.remove('nav-overlay--open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  navOverlay.addEventListener('click', closeDrawer);

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navDrawer.classList.contains('nav-drawer--open')) {
      closeDrawer();
    }
  });
});
