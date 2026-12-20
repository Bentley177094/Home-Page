/* ==========================================================================
   My Hub shared bars. This one file adds the top bar and the announcements
   bar to every page that loads it, so edit it here and every page updates.

   TO ADD AN ANNOUNCEMENT: copy one { ... } line inside "announcements" below,
   change the words, and save. Newest first is best. To hide the bar on all
   pages, set announcementsOn to false.
   ========================================================================== */
(function () {
  var HUB = {
    homeUrl: 'index.html',
    homeLabel: 'My Hub',
    announcementsOn: true,
    announcements: [
      { tag: 'New', text: 'Welcome to the new hub. News about new projects will show up here.', link: 'portfolio.html', linkText: 'See my portfolio' }
      // { tag: 'New', text: 'Your next announcement here.', link: '', linkText: '' },
    ]
  };

  /* ---------------------------- do not edit below ---------------------------- */
  var cs = document.currentScript;
  var pageLabel = cs ? cs.getAttribute('data-page') : '';
  var isHome = document.documentElement.hasAttribute('data-hub-home');
  var items = HUB.announcements || [];
  var showAnn = HUB.announcementsOn && items.length;
  if (isHome && !showAnn) return;

  var css = '' +
    '.hb{font-family:"Archivo",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:14px;line-height:1.4;color:#e9ebec;margin:0;position:relative;z-index:50}' +
    '.hb *{box-sizing:border-box}' +
    '.hb a{color:inherit}' +
    '.hb :focus-visible{outline:2px solid #b8ff3c;outline-offset:2px}' +
    '.hb-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px clamp(14px,4vw,32px);background:#121314;border-bottom:1px solid #2d3032}' +
    '.hb-back{display:inline-flex;align-items:center;gap:8px;font-weight:800;text-decoration:none;letter-spacing:-.01em}' +
    '.hb-back i{display:inline-block;width:.6em;height:.6em;background:#b8ff3c}' +
    '.hb-back span{color:#8b9296;font-weight:600}' +
    '.hb-back:hover span{color:#b8ff3c}' +
    '.hb-page{color:#8b9296;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}' +
    '.hb-ann{display:flex;align-items:center;gap:12px;padding:8px clamp(14px,4vw,32px);background:#b8ff3c;color:#121314}' +
    '.hb-ann[hidden]{display:none}' +
    '.hb-tag{flex:none;background:#121314;color:#b8ff3c;font-weight:800;font-size:12px;padding:1px 8px}' +
    '.hb-text{flex:1;margin:0;font-weight:600;min-width:0}' +
    '.hb-text a{font-weight:800;margin-left:6px;white-space:nowrap}' +
    '.hb-ctl{flex:none;display:flex;align-items:center;gap:4px}' +
    '.hb-ctl button{font:inherit;font-weight:800;line-height:1;background:transparent;color:#121314;border:1px solid transparent;padding:4px 8px;cursor:pointer}' +
    '.hb-ctl button:hover{border-color:#121314}' +
    '.hb-count{font-size:12px;font-weight:700;min-width:2.4em;text-align:center}' +
    '@media (max-width:520px){.hb-page{display:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var wrap = document.createElement('div');
  wrap.className = 'hb';

  if (!isHome) {
    var top = document.createElement('div');
    top.className = 'hb-top';
    var back = document.createElement('a');
    back.className = 'hb-back';
    back.href = HUB.homeUrl;
    back.innerHTML = '<i></i>';
    var lbl = document.createElement('span');
    lbl.textContent = '\u2190 Back to ' + HUB.homeLabel;
    back.appendChild(lbl);
    var pg = document.createElement('span');
    pg.className = 'hb-page';
    pg.textContent = pageLabel || document.title;
    top.appendChild(back);
    top.appendChild(pg);
    wrap.appendChild(top);
  }

  if (showAnn) {
    var sig = items.map(function (a) { return a.text; }).join('|');
    var key = 'hubAnnDismissed';
    var dismissed = false;
    try { dismissed = localStorage.getItem(key) === sig; } catch (e) {}

    if (!dismissed) {
      var bar = document.createElement('div');
      bar.className = 'hb-ann';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Announcements');
      var tag = document.createElement('span');
      tag.className = 'hb-tag';
      var p = document.createElement('p');
      p.className = 'hb-text';
      p.setAttribute('aria-live', 'polite');
      var msg = document.createElement('span');
      var lnk = document.createElement('a');
      p.appendChild(msg);
      p.appendChild(lnk);
      var ctl = document.createElement('div');
      ctl.className = 'hb-ctl';
      var count = document.createElement('span');
      count.className = 'hb-count';
      var prev = document.createElement('button');
      prev.type = 'button'; prev.textContent = '\u2039'; prev.setAttribute('aria-label', 'Previous announcement');
      var next = document.createElement('button');
      next.type = 'button'; next.textContent = '\u203A'; next.setAttribute('aria-label', 'Next announcement');
      var close = document.createElement('button');
      close.type = 'button'; close.textContent = '\u00D7'; close.setAttribute('aria-label', 'Dismiss announcements');
      if (items.length > 1) { ctl.appendChild(prev); ctl.appendChild(count); ctl.appendChild(next); }
      ctl.appendChild(close);
      bar.appendChild(tag); bar.appendChild(p); bar.appendChild(ctl);
      wrap.appendChild(bar);

      var i = 0, paused = false;
      var show = function (n) {
        i = (n + items.length) % items.length;
        var a = items[i];
        tag.textContent = a.tag || 'News';
        tag.style.display = a.tag === '' ? 'none' : '';
        msg.textContent = a.text || '';
        if (a.link) { lnk.href = a.link; lnk.textContent = (a.linkText || 'Read more') + ' \u2192'; lnk.style.display = ''; }
        else { lnk.style.display = 'none'; }
        count.textContent = (i + 1) + '/' + items.length;
      };
      show(0);
      prev.addEventListener('click', function () { show(i - 1); });
      next.addEventListener('click', function () { show(i + 1); });
      close.addEventListener('click', function () {
        bar.hidden = true;
        try { localStorage.setItem(key, sig); } catch (e) {}
      });
      bar.addEventListener('mouseenter', function () { paused = true; });
      bar.addEventListener('mouseleave', function () { paused = false; });
      bar.addEventListener('focusin', function () { paused = true; });
      bar.addEventListener('focusout', function () { paused = false; });
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (items.length > 1 && !reduce) {
        setInterval(function () { if (!paused && !bar.hidden) show(i + 1); }, 7000);
      }
    }
  }

  if (!wrap.children.length) return;
  // Placed before <body> so it works whatever layout each page's body uses.
  document.documentElement.insertBefore(wrap, document.body);
})();
