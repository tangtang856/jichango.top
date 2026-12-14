// 纯原生轻量交互：侧栏抽屉 + 场景筛选 + 阅读进度条 + 返回顶部 + 顶部「联络我们」弹窗
(function () {
  var toggleBtn = document.getElementById('drawer-toggle');
  var closeBtn = document.getElementById('drawer-close');
  var sidebar = document.getElementById('app-sidebar');
  var backdrop = document.getElementById('drawer-backdrop');

  function setDrawer(open) {
    if (!sidebar) return;
    sidebar.classList.toggle('is-open', open);
    if (backdrop) backdrop.hidden = !open;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(open));
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var isOpen = sidebar && sidebar.classList.contains('is-open');
      setDrawer(!isOpen);
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', function () { setDrawer(false); });
  }
  if (backdrop) {
    backdrop.addEventListener('click', function () { setDrawer(false); });
  }

  // 场景筛选标签（支持 file:// 离线使用）
  var filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach(function (group) {
    var buttons = group.querySelectorAll('[data-filter]');
    var targetId = group.getAttribute('data-filter-group');
    var container = document.getElementById(targetId);
    if (!container) return;
    var items = container.querySelectorAll('[data-scenario]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        items.forEach(function (row) {
          var scen = row.getAttribute('data-scenario') || '';
          row.hidden = val !== 'all' && scen.indexOf(val) === -1;
        });
      });
    });
  });

  // 顶部栏「联络我们」按钮与专业联络弹窗（全站统一生效）
  var topbarRight = document.querySelector('.topbar-right');
  if (topbarRight && !document.getElementById('topbar-contact-btn')) {
    var contactBtn = document.createElement('button');
    contactBtn.type = 'button';
    contactBtn.id = 'topbar-contact-btn';
    contactBtn.className = 'topbar-btn topbar-btn--contact';
    contactBtn.textContent = '联络我们';
    topbarRight.insertBefore(contactBtn, topbarRight.firstChild);

    var modalWrap = document.createElement('div');
    modalWrap.id = 'contact-modal-backdrop';
    modalWrap.className = 'contact-modal-backdrop';
    modalWrap.hidden = true;
    modalWrap.setAttribute('role', 'dialog');
    modalWrap.setAttribute('aria-modal', 'true');
    modalWrap.setAttribute('aria-labelledby', 'contact-modal-title');
    modalWrap.innerHTML =
      '<div class="contact-modal">' +
        '<div class="contact-modal-head">' +
          '<div>' +
            '<span class="bento-kicker" style="margin-bottom:0.35rem;">OFFICIAL CONTACT · jichango.top</span>' +
            '<h2 id="contact-modal-title">商务合作与读者联络</h2>' +
            '<p>品牌评测收录、资费核验更新、商务合作与选型咨询</p>' +
          '</div>' +
          '<button type="button" class="contact-modal-close" id="contact-modal-close" aria-label="关闭联络窗口">✕</button>' +
        '</div>' +
        '<div class="contact-modal-body">' +
          '<p class="contact-scope">欢迎通过以下官方渠道与站长直接联系。为提升沟通效率，来信或私信时建议注明「合作事项 / 涉及品牌或页面链接」，我们通常会在 24 小时内回复。</p>' +
          '<div class="contact-channels">' +
            '<div class="contact-channel-card">' +
              '<div class="contact-channel-info">' +
                '<strong>Gmail 官方邮箱</strong>' +
                '<span>xintangtang888@gmail.com</span>' +
              '</div>' +
              '<div class="contact-channel-actions">' +
                '<button type="button" class="btn-copy-sm" data-copy="xintangtang888@gmail.com">复制</button>' +
                '<a href="mailto:xintangtang888@gmail.com" class="topbar-btn topbar-btn--primary">发送 Gmail →</a>' +
              '</div>' +
            '</div>' +
            '<div class="contact-channel-card">' +
              '<div class="contact-channel-info">' +
                '<strong>Telegram 即时联络</strong>' +
                '<span>@xintangtang</span>' +
              '</div>' +
              '<div class="contact-channel-actions">' +
                '<button type="button" class="btn-copy-sm" data-copy="@xintangtang">复制</button>' +
                '<a href="https://t.me/xintangtang" class="topbar-btn topbar-btn--primary" target="_blank" rel="noopener noreferrer">打开 Telegram →</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="contact-modal-foot">' +
            '说明：本站专注机场节点客观信息整理与选型参考，不代理第三方服务商个人订单售后；如遇套餐变动反馈或品牌合作洽谈，请优先通过 Telegram 联系以获得更快响应。' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modalWrap);

    function openContact() {
      modalWrap.hidden = false;
    }
    function closeContact() {
      modalWrap.hidden = true;
    }

    contactBtn.addEventListener('click', openContact);
    modalWrap.querySelector('#contact-modal-close').addEventListener('click', closeContact);
    modalWrap.addEventListener('click', function (e) {
      if (e.target === modalWrap) closeContact();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modalWrap.hidden) closeContact();
    });

    modalWrap.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(function () {
            btn.textContent = '已复制 ✓';
            setTimeout(function () { btn.textContent = '复制'; }, 1600);
          });
        } else {
          var ta = document.createElement('textarea');
          ta.value = val;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          btn.textContent = '已复制 ✓';
          setTimeout(function () { btn.textContent = '复制'; }, 1600);
        }
      });
    });
  }

  // 阅读进度条（文章页自动显示）
  var isArticle = !!document.querySelector('.article-body-card');
  var progressBar = null;
  if (isArticle) {
    progressBar = document.createElement('div');
    progressBar.className = 'read-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressBar);
  }

  // 返回顶部悬浮按钮（全站页面统一可用）
  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', '返回页面顶部');
  topBtn.title = '返回顶部';
  topBtn.textContent = '↑';
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(topBtn);

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    topBtn.classList.toggle('is-visible', y > 320);
    if (progressBar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
