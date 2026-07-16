(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  root.classList.add('js');
  const navButton = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const year = document.querySelector('#current-year');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    themeButton.setAttribute('aria-label', theme === 'dark' ? '切换浅色模式' : '切换深色模式');
    themeColor.setAttribute('content', theme === 'dark' ? '#151817' : '#f4f1ea');
  };

  applyTheme(savedTheme || (systemPrefersDark ? 'dark' : 'light'));

  themeButton.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  });

  const closeNav = () => {
    navButton.setAttribute('aria-expanded', 'false');
    navButton.setAttribute('aria-label', '打开导航');
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  };

  navButton.addEventListener('click', () => {
    const willOpen = navButton.getAttribute('aria-expanded') !== 'true';
    navButton.setAttribute('aria-expanded', String(willOpen));
    navButton.setAttribute('aria-label', willOpen ? '关闭导航' : '打开导航');
    nav.classList.toggle('is-open', willOpen);
    document.body.classList.toggle('nav-open', willOpen);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav();
  });

  year.textContent = new Date().getFullYear();

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add('is-visible'));
  }
})();
