(function(){
  const docEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  function getSystemPrefersDark(){
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function getCurrentTheme(){
    const stored = localStorage.getItem('theme');
    if(stored === 'light' || stored === 'dark') return stored;
    return getSystemPrefersDark() ? 'dark' : 'light';
  }
  function applyTheme(theme){
    docEl.setAttribute('data-theme', theme);
    try{localStorage.setItem('theme', theme)}catch(e){}
    if(themeToggle){ themeToggle.textContent = theme === 'dark' ? '🌞' : '🌙'; }
  }
  function toggleTheme(){
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  function toggleMenu(){
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  function closeMenuOnNav(){
    if(window.innerWidth <= 760){
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded','false');
    }
  }

  function enhanceAnchorsSmoothScroll(){
    document.querySelectorAll('a[href^="#"]').forEach(function(link){
      link.addEventListener('click', function(e){
        const id = this.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
          closeMenuOnNav();
          history.pushState(null, '', '#'+id);
        }
      })
    })
  }

  function validateEmail(value){
    return /.+@.+\..+/.test(value);
  }

  function setupForm(){
    if(!form || !formStatus) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name){ formStatus.textContent = 'Введите имя'; return; }
      if(!validateEmail(email)){ formStatus.textContent = 'Введите корректный email'; return; }
      if(!message){ formStatus.textContent = 'Введите сообщение'; return; }
      formStatus.textContent = 'Сообщение отправлено (демо)';
      form.reset();
    })
  }

  function init(){
    applyTheme(getCurrentTheme());
    if(themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if(menuToggle && navLinks){ menuToggle.addEventListener('click', toggleMenu); }
    enhanceAnchorsSmoothScroll();
    setupForm();
    if(yearEl){ yearEl.textContent = String(new Date().getFullYear()); }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
