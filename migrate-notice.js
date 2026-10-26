/* 站点迁移提醒：每天首次打开提醒一次，10 秒后自动关闭，点击可直接跳转新站 */
(function () {
  try {
    var KEY = 'cc_migrate_notice_day';
    var d = new Date();
    var today = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var seen = false;
    try { seen = localStorage.getItem(KEY) === today; } catch (e) {}
    if (seen) return;
    try { localStorage.setItem(KEY, today); } catch (e) {}

    var NEW_SITE = 'https://consultant-club.pages.dev';
    var TOTAL = 10;

    var css = ''
      + '#ccMigrate{position:fixed;inset:0;z-index:2147483600;display:none;align-items:center;justify-content:center;padding:22px;background:rgba(8,9,24,.8);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .4s ease}'
      + '#ccMigrate.show{opacity:1}'
      + '#ccMigrate .ccmg-card{position:relative;width:100%;max-width:580px;box-sizing:border-box;padding:34px 30px 24px;border-radius:22px;border:1px solid rgba(240,194,75,.5);background:linear-gradient(155deg,#22245a,#14153a 55%,#2a2c6d);box-shadow:0 30px 90px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,255,255,.08);color:#f7f5ef;font-family:var(--sans,"Noto Sans SC",-apple-system,"PingFang SC","Microsoft YaHei",sans-serif);transform:translateY(16px) scale(.97);transition:transform .4s cubic-bezier(.16,1,.3,1);text-align:left}'
      + '#ccMigrate.show .ccmg-card{transform:none}'
      + '#ccMigrate .ccmg-badge{display:inline-block;padding:5px 12px;border-radius:999px;background:var(--amber,#f0c24b);color:#1a1b3f;font-size:12px;font-weight:800;letter-spacing:.14em}'
      + '#ccMigrate .ccmg-title{margin:16px 0 10px;font-family:var(--serif-cn,"Noto Serif SC",serif);font-size:clamp(20px,3.4vw,26px);line-height:1.35;color:#fff;font-weight:700}'
      + '#ccMigrate .ccmg-desc{margin:0 0 16px;font-size:15px;line-height:1.8;color:rgba(247,245,239,.88)}'
      + '#ccMigrate .ccmg-desc strong{color:var(--amber,#f0c24b);font-weight:700}'
      + '#ccMigrate .ccmg-link{display:block;margin:0 0 20px;padding:12px 14px;border-radius:12px;border:1px dashed rgba(240,194,75,.55);background:rgba(240,194,75,.1);color:#ffe79b;font-family:var(--mono,ui-monospace,monospace);font-size:14px;word-break:break-all;text-decoration:none}'
      + '#ccMigrate .ccmg-link:hover{background:rgba(240,194,75,.18);color:#fff}'
      + '#ccMigrate .ccmg-actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center}'
      + '#ccMigrate .ccmg-btn{flex:1 1 auto;text-align:center;padding:14px 20px;border-radius:12px;background:linear-gradient(135deg,#f0c24b,#c99a2e);color:#1a1b3f;font-weight:800;font-size:15px;text-decoration:none;box-shadow:0 10px 26px rgba(240,194,75,.28)}'
      + '#ccMigrate .ccmg-btn:hover{filter:brightness(1.08)}'
      + '#ccMigrate .ccmg-close{flex:0 0 auto;padding:14px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#f7f5ef;font-family:inherit;font-size:14px;cursor:pointer}'
      + '#ccMigrate .ccmg-close:hover{background:rgba(255,255,255,.1)}'
      + '#ccMigrate .ccmg-progress{margin:18px 0 8px;height:4px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden}'
      + '#ccMigrate .ccmg-progress span{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#f0c24b,#ffe79b);transition:width 1s linear}'
      + '#ccMigrate .ccmg-tip{margin:0;font-size:12.5px;letter-spacing:.04em;color:rgba(247,245,239,.62)}'
      + '@media(max-width:520px){#ccMigrate .ccmg-card{padding:26px 20px 20px}#ccMigrate .ccmg-title{font-size:19px}}';

    var html = ''
      + '<div class="ccmg-card">'
      + '<span class="ccmg-badge">重 要 通 知</span>'
      + '<h2 class="ccmg-title" id="ccMgTitle">Consultant Club 已全面转移到新网站</h2>'
      + '<p class="ccmg-desc" id="ccMgDesc">本网站服务时间截止到 <strong>2026 年 11 月 15 日</strong>，请尽快转移到新网址登录。</p>'
      + '<a class="ccmg-link" href="' + NEW_SITE + '" target="_blank" rel="noopener">新网址：https://consultant-club.pages.dev</a>'
      + '<div class="ccmg-actions">'
      + '<a class="ccmg-btn" href="' + NEW_SITE + '" target="_blank" rel="noopener">立即前往新网站 →</a>'
      + '<button class="ccmg-close" id="ccMgClose" type="button">关闭</button>'
      + '</div>'
      + '<div class="ccmg-progress"><span id="ccMgBar"></span></div>'
      + '<p class="ccmg-tip">本提示 <b id="ccMgSec">' + TOTAL + '</b> 秒后自动关闭，每天首次打开提醒一次</p>'
      + '</div>';

    function boot() {
      if (document.getElementById('ccMigrate')) return;
      var style = document.createElement('style');
      style.id = 'ccMigrateStyle';
      style.textContent = css;
      document.head.appendChild(style);

      var wrap = document.createElement('div');
      wrap.id = 'ccMigrate';
      wrap.setAttribute('role', 'alertdialog');
      wrap.setAttribute('aria-modal', 'true');
      wrap.setAttribute('aria-labelledby', 'ccMgTitle');
      wrap.setAttribute('aria-describedby', 'ccMgDesc');
      wrap.innerHTML = html;
      document.body.appendChild(wrap);

      var bar = wrap.querySelector('#ccMgBar');
      var sec = wrap.querySelector('#ccMgSec');
      var btn = wrap.querySelector('#ccMgClose');
      var left = TOTAL;
      var timer = null;
      var closed = false;

      function close() {
        if (closed) return;
        closed = true;
        if (timer) { clearTimeout(timer); timer = null; }
        wrap.classList.remove('show');
        setTimeout(function () { wrap.style.display = 'none'; }, 420);
      }

      function tick() {
        left--;
        if (sec) sec.textContent = String(Math.max(left, 0));
        if (bar) bar.style.width = (100 * (TOTAL - left) / TOTAL) + '%';
        if (left <= 0) { close(); return; }
        timer = setTimeout(tick, 1000);
      }

      wrap.style.display = 'flex';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { wrap.classList.add('show'); });
      });
      if (btn) btn.addEventListener('click', close);
      wrap.addEventListener('click', function (ev) { if (ev.target === wrap) close(); });
      document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(); });
      timer = setTimeout(tick, 1000);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  } catch (e) {}
})();
