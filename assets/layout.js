/* ===== Site-wide settings: edit here and every page updates ===== */
window.SITE = {
  name: 'Reshad Bin Kibria',
  tagline: 'Technical Director · Lead Unity & C# Developer.<br>Building games 100M+ players love.',
  email: 'reshad.hstu@gmail.com',
  phone: '+880 1712 527577',
  location: 'Dhaka, Bangladesh',
  linkedin: 'https://www.linkedin.com/in/reshadhstu/',
  github: 'https://github.com/reshadhstu',
  youtube: 'https://www.youtube.com/@AlienideInteractive',
  home: 'https://reshadhstu.github.io/', // the one true address of this site (used to detect copies)
  menu: [['index.html', 'Home'], ['works.html', 'Works'], ['blog.html', 'Blog'], ['contact.html', 'Contact']],
};

/* ===== Shared header & footer (no need to edit below) ===== */
(function () {
  var S = window.SITE;
  var I = {
    li: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 3V21H9z',
    gh: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z',
    yt: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z',
    ml: 'M2 5h20v14H2zm2 2v.5l8 5 8-5V7l-8 5z',
  };
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/^post\.html$/, 'blog.html');
  var svg = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + I[k] + '"/></svg>'; };
  var menu = function (cls) { return S.menu.map(function (m) { return '<a href="' + m[0] + '"' + (cls && m[0] === page ? ' class="on"' : '') + '>' + m[1] + '</a>'; }).join(''); };

  /* ===== Copy protection (deterrents) ===== */
  // 1) Copied site? If this page is served from any other domain, show a banner pointing to the original.
  var okHost = /^(reshadhstu\.github\.io|localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname) || location.protocol === 'file:';
  if (!okHost) {
    var warn = function () {
      if (document.getElementById('rx-orig')) return;
      var b = document.createElement('div'); b.id = 'rx-orig';
      b.innerHTML = 'This is an unauthorised copy of <a href="' + S.home + '">' + S.name + '\'s portfolio</a>. View the original at <a href="' + S.home + '">' + S.home.replace(/^https?:\/\/|\/$/g, '') + '</a>.';
      b.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:2147483647;padding:12px 16px;background:#ff2bd6;color:#fff;font:600 14px/1.4 system-ui,sans-serif;text-align:center';
      document.body.appendChild(b);
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', warn) : warn();
  }
  // 2) Images: no right-click "Save image" and no dragging them out. Text stays selectable so recruiters can copy your email.
  document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('img,picture,.cv,.ic')) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });
  // 3) Block the usual "save page / view source / DevTools" shortcuts (Ctrl/Cmd+S, Ctrl/Cmd+U, F12, Ctrl+Shift+I/J/C, Cmd+Opt+I/J/C).
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase(), m = e.ctrlKey || e.metaKey;
    if (k === 'f12' || (m && (k === 's' || k === 'u')) || (m && (e.shiftKey || e.altKey) && (k === 'i' || k === 'j' || k === 'c'))) e.preventDefault();
  });
  // 4) Long text copied from the site carries a credit line. Short copies (an email, a project name) stay clean.
  document.addEventListener('copy', function (e) {
    var t = String(window.getSelection() || '');
    if (t.length < 120 || !e.clipboardData) return;
    e.clipboardData.setData('text/plain', t + '\n\n— Source: ' + S.name + ', ' + S.home + ' (© All rights reserved)');
    e.preventDefault();
  });
  // 5) Embedded inside someone else's site (iframe)? Hide the page and offer a link to the original instead.
  var framed = false; try { framed = window.top !== window.self && window.top.location.hostname !== location.hostname; } catch (x) { framed = true; }
  if (framed) {
    document.documentElement.style.visibility = 'hidden';
    var fb = function () {
      document.body.innerHTML = '<p style="font:600 16px system-ui,sans-serif;text-align:center;padding:40px;color:#fff;background:#0b0a14">View this portfolio on the original site: <a style="color:#00f0ff" target="_top" href="' + S.home + '">' + S.home + '</a></p>';
      document.documentElement.style.visibility = 'visible';
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fb) : fb();
  }

  window.RX = {
    nav: function () {
      document.currentScript.insertAdjacentHTML('afterend', '<header class="rx-nav"><div class="rx-in"><a class="rx-lg" href="index.html" aria-label="Portfolio home"><img src="assets/logo.svg" alt="" width="38" height="40"><span>PORTFOLIO</span></a><nav class="rx-ln">' + menu(1) + '</nav></div></header>');
    },
    footer: function () {
      document.currentScript.insertAdjacentHTML('afterend',
        '<footer class="rx-ft"><div class="rx-fl"></div><div class="rx-fw">' +
        '<div><div class="rx-flg">RESHAD</div><p class="rx-tg">' + S.tagline + '</p></div>' +
        '<div class="rx-ls"><div class="rx-h6">NAVIGATE</div>' + menu(0) + '</div>' +
        '<div><div class="rx-h6">CONNECT</div><div class="rx-so">' +
        '<a style="--k:#00f0ff" href="' + S.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + svg('li') + '</a>' +
        '<a style="--k:#8b5cff" href="' + S.github + '" target="_blank" rel="noopener" aria-label="GitHub">' + svg('gh') + '</a>' +
        '<a style="--k:#ff2bd6" href="' + S.youtube + '" target="_blank" rel="noopener" aria-label="YouTube">' + svg('yt') + '</a>' +
        '<a style="--k:#ffd84d" href="mailto:' + S.email + '" aria-label="Email">' + svg('ml') + '</a>' +
        '</div><p class="rx-tg">' + S.email + '<br>' + S.phone + '</p></div>' +
        '<div class="rx-cp"><span>© ' + new Date().getFullYear() + ' ' + S.name + '. All rights reserved. · ' + S.location + '</span><span>Crafted with <b>Unity energy</b> &amp; neon ⚡</span></div>' +
        '</div></footer>');
    },
  };
})();
