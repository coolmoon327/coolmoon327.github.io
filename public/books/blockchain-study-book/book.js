/**
 * Blockchain Study Book — Bilingual (EN/ZH), Light/Dark & Astro Host Embed Sync
 * Automatically hides its own navbar when ?embedded=1 (or inside an iframe)
 * and syncs language + dark/light theme with the host homepage Navbar.
 */
(function () {
  function readStore(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStore(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  var params = new URLSearchParams(window.location.search);
  var isEmbedded = params.get('embedded') === '1' || window.self !== window.top;
  if (isEmbedded) {
    document.documentElement.setAttribute('data-embedded', '1');
  }

  function getInitialLang() {
    var q = params.get('lang');
    if (q === 'en' || q === 'zh') return q;
    var saved = readStore('book_lang');
    if (saved === 'en' || saved === 'zh') return saved;
    var attr = document.documentElement.getAttribute('data-lang');
    return (attr === 'en' || attr === 'zh') ? attr : 'en';
  }

  function getInitialTheme() {
    var saved = readStore('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function syncInternalLinks(lang) {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#') || raw.startsWith('http') || raw.startsWith('mailto:')) return;
      var parts = raw.split('#');
      var base = parts[0].split('?')[0];
      if (!base.endsWith('.html')) return;
      var nextParams = new URLSearchParams();
      nextParams.set('lang', lang);
      if (isEmbedded) nextParams.set('embedded', '1');
      a.setAttribute('href', base + '?' + nextParams.toString() + (parts[1] ? '#' + parts[1] : ''));
    });
  }

  function applyLang(lang, updateUrl) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    if (!isEmbedded) writeStore('book_lang', lang);

    var titleAttr = document.documentElement.getAttribute(lang === 'zh' ? 'data-title-zh' : 'data-title-en');
    if (titleAttr) document.title = titleAttr;

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.textContent = lang === 'zh' ? 'English' : '中文';
      btn.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换至中文');
    });

    syncInternalLinks(lang);

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      if (isEmbedded) url.searchParams.set('embedded', '1');
      window.history.replaceState(null, '', url.toString());
    }
  }

  function updateThemeIcons(theme) {
    document.querySelectorAll('[data-light-toggle-icon]').forEach(function (el) {
      var icon = el.getAttribute('data-light-toggle-icon');
      var show = (theme === 'dark' && icon === 'sun') || (theme === 'light' && icon === 'moon');
      el.style.display = show ? 'inline-flex' : 'none';
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (!isEmbedded) writeStore('theme', theme);
    updateThemeIcons(theme);
  }

  var initLang = getInitialLang();
  var initTheme = getInitialTheme();
  document.documentElement.setAttribute('data-lang', initLang);
  document.documentElement.setAttribute('data-theme', initTheme);

  // Live theme sync from host Astro BookPost.astro
  window.addEventListener('message', function (ev) {
    if (ev.origin !== window.location.origin) return;
    if (ev.data && ev.data.type === 'host-theme' && (ev.data.theme === 'dark' || ev.data.theme === 'light')) {
      applyTheme(ev.data.theme);
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(initLang, false);
    applyTheme(initTheme);

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-lang') || 'en';
        applyLang(cur === 'zh' ? 'en' : 'zh', true);
      });
    });

    document.querySelectorAll('[data-light-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    });
  });
})();
