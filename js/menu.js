// Slide-in header menu for phones and tablets. Desktop keeps the normal header links.
(function () {
  var wrap = document.querySelector('header .wrap');
  var nav = wrap && wrap.querySelector('nav');
  if (!nav) return;

  var css = document.createElement('style');
  css.textContent =
    '.menu-btn,.menu-bg,.menu{display:none}' +
    '@media(max-width:960px){' +
    'header nav{display:none}header .wrap .btn{margin-left:auto;white-space:nowrap}' +
    '.menu-btn{display:grid;place-content:center;gap:5px;flex:none;width:40px;height:40px;background:none;border:1px solid var(--l);border-radius:10px;cursor:pointer}' +
    '.menu-btn span{display:block;width:18px;height:2px;border-radius:2px;background:var(--d)}' +
    '.menu-bg{display:block;position:fixed;inset:0;z-index:20;background:rgba(10,30,20,.45);opacity:0;visibility:hidden;transition:.25s}' +
    '.menu{display:flex;flex-direction:column;position:fixed;top:0;right:0;bottom:0;z-index:21;width:min(300px,85vw);overflow-y:auto;overscroll-behavior:contain;background:#fff;padding:16px 22px 28px;transform:translateX(100%);visibility:hidden;transition:transform .25s,visibility .25s}' +
    '.menu-open .menu{transform:none;visibility:visible}.menu-open .menu-bg{opacity:1;visibility:visible}.menu-open{overflow:hidden}' +
    '.menu a{display:block;text-decoration:none;color:var(--t);font-size:17px;padding:13px 0;border-bottom:1px solid var(--l)}' +
    '.menu a.btn{margin-top:22px;padding:13px 20px;color:#fff;text-align:center;border:2px solid var(--d)}' +
    '.menu-close{align-self:flex-end;width:40px;height:40px;font-size:28px;line-height:1;background:none;border:0;color:var(--d);cursor:pointer}' +
    '}' +
    '@media(max-width:420px){header .wrap{gap:10px;padding:0 16px}}' +
    '@media(max-width:360px){header .wrap{gap:8px;padding:0 14px}header .brand img{width:120px;height:20px}header .wrap .btn{padding:8px 11px;font-size:13px}}' +
    '@media(prefers-reduced-motion:reduce){.menu,.menu-bg{transition:none}}';
  document.head.appendChild(css);

  var open = document.createElement('button');
  open.type = 'button';
  open.className = 'menu-btn';
  open.setAttribute('aria-label', 'Open menu');
  open.setAttribute('aria-expanded', 'false');
  open.setAttribute('aria-controls', 'site-menu');
  open.innerHTML = '<span></span><span></span><span></span>';
  wrap.appendChild(open);

  var bg = document.createElement('div');
  bg.className = 'menu-bg';
  var menu = document.createElement('div');
  menu.className = 'menu';
  menu.id = 'site-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', 'Menu');

  var close = document.createElement('button');
  close.type = 'button';
  close.className = 'menu-close';
  close.setAttribute('aria-label', 'Close menu');
  close.textContent = '×';
  menu.appendChild(close);

  function link(href, text) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    menu.appendChild(a);
  }
  var path = location.pathname;
  var isHome = /(\/|index\.html)$/.test(path);
  if (!isHome) link('/', 'Home');
  if (!nav.querySelector('a[href="use-cases.html"]') && !/use-cases\.html$/.test(path)) link('use-cases.html', 'Use cases');
  nav.querySelectorAll('a').forEach(function (a) { menu.appendChild(a.cloneNode(true)); });

  var install = wrap.querySelector('a.btn');
  if (install) {
    var cta = install.cloneNode(true);
    cta.className = 'btn';
    cta.setAttribute('data-place', 'install_menu');
    cta.addEventListener('click', function () {
      if (window.gtag) gtag('event', 'install_click', { place: 'install_menu' });
    });
    menu.appendChild(cta);
  }
  document.body.appendChild(bg);
  document.body.appendChild(menu);

  function set(isOpen) {
    document.documentElement.classList.toggle('menu-open', isOpen);
    open.setAttribute('aria-expanded', String(isOpen));
  }
  function shut() { set(false); open.focus({ preventScroll: true }); }
  open.addEventListener('click', function () {
    set(true);
    setTimeout(function () { close.focus({ preventScroll: true }); }, 50);
  });
  close.addEventListener('click', shut);
  bg.addEventListener('click', shut);
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.documentElement.classList.contains('menu-open')) shut();
  });
  window.matchMedia('(min-width:961px)').addEventListener('change', function (e) { if (e.matches) set(false); });
})();
