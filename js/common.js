/* ============================================================
   同辉顾问官网 · 公共组件与交互
   ============================================================ */

/* 当前页面 key（由各页面在引入前设置 window.PAGE_KEY） */
const PAGE_KEY = window.PAGE_KEY || '';

/* ---------- 渲染顶部导航 ---------- */
function renderHeader() {
  const navItems = NAV.map(item => {
    const sub = item.sub
      ? `<ul class="submenu">${item.sub.map(s => `<a href="${item.href}">${s}</a>`).join('')}</ul>`
      : '';
    return `<li class="${item.noSub ? 'no-sub' : ''} ${PAGE_KEY === item.key ? 'active' : ''}">
      <a href="${item.href}">${item.text}</a>${sub}
    </li>`;
  }).join('');

  const html = `
  <header class="site-header" id="siteHeader">
    <div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="同辉顾问首页">
        <span class="brand-mark">同</span>
        <span class="brand-text"><b>同辉顾问</b><small>TONGHUI CONSULTING</small></span>
      </a>
      <nav class="main-nav" id="mainNav">${navItems}
        <li class="no-sub"><a href="contact.html">联系我们</a></li>
      </nav>
      <a class="header-cta" href="contact.html">联系我们</a>
      <button class="menu-toggle" id="menuToggle" aria-label="展开菜单"><span></span><span></span></button>
    </div>
  </header>`;
  document.body.insertAdjacentHTML('afterbegin', html);

  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  // 首页顶部透明感由滚动控制；内页默认浅色
  function updateHeader() {
    if (PAGE_KEY === 'home') {
      header.classList.toggle('solid', window.scrollY > 40);
    } else {
      header.classList.add('light');
      header.classList.toggle('solid', window.scrollY > 40);
    }
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.classList.toggle('active');
  });
  // 移动端二级菜单展开
  nav.querySelectorAll('li').forEach(li => {
    const a = li.querySelector(':scope > a');
    if (a && li.querySelector('.submenu')) {
      a.addEventListener('click', e => {
        if (window.innerWidth <= 860) {
          e.preventDefault();
          li.classList.toggle('open');
        }
      });
    }
  });
}

/* ---------- 渲染页脚 ---------- */
function renderFooter() {
  const quickLinks = NAV.map(i => `<li><a href="${i.href}">${i.text}</a></li>`).join('');
  const html = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="logos">
            <span class="brand-mark">同</span>
            <img src="assets/img/logo-aicx.png" alt="AICX" class="aicx-white">
            <img src="assets/img/logo-aijingying.png" alt="AI经营进化论">
          </div>
          <p style="margin-top:18px;max-width:320px">${SITE.intro}</p>
        </div>
        <div class="footer-col">
          <h4>快速导航</h4>
          <ul>${quickLinks}<li><a href="contact.html">联系我们</a></li></ul>
        </div>
        <div class="footer-col">
          <h4>联系我们</h4>
          <ul class="footer-contact">
            ${SITE.addresses.map(a => `<li><b>地址</b><span>${a}</span></li>`).join('')}
            ${SITE.phones.map(p => `<li><b>电话</b><span>${p}</span></li>`).join('')}
            ${SITE.emails.map(e => `<li><b>邮箱</b><span>${e}</span></li>`).join('')}
            <li><b>官网</b><span>${SITE.site}</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-top" style="grid-template-columns:1fr; border:0; padding-bottom:30px">
        <div class="footer-col">
          <h4>关注我们</h4>
          <div class="footer-qr">
            <figure><img src="assets/img/qr-gzh.png" alt="AI经营进化论公众号"><figcaption>AI经营进化论</figcaption></figure>
            <figure><img src="assets/img/qr-xcx.png" alt="AICX学习平台小程序"><figcaption>AICX学习平台</figcaption></figure>
            <figure><img src="assets/img/qr-sph.png" alt="AICX视频号"><figcaption>AICX视频号</figcaption></figure>
            <figure><img src="assets/img/qr-kf.png" alt="客服微信"><figcaption>客服微信</figcaption></figure>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 同辉顾问 · ${SITE.icp}</span>
        <span>助力企业经营进化，成就 AI 时代先锋</span>
      </div>
    </div>
  </footer>
  <button class="back-top" id="backTop" aria-label="返回顶部">↑</button>
  <div class="modal-mask" id="modalMask"><div class="modal" id="modalBox"></div></div>`;
  document.body.insertAdjacentHTML('beforeend', html);

  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const mask = document.getElementById('modalMask');
  mask.addEventListener('click', e => { if (e.target === mask) closeModal(); });
}

/* ---------- 模态框 ---------- */
function openModal(contentHtml) {
  const mask = document.getElementById('modalMask');
  const box = document.getElementById('modalBox');
  box.innerHTML = `<button class="modal-close" onclick="closeModal()" aria-label="关闭">×</button>${contentHtml}`;
  mask.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const mask = document.getElementById('modalMask');
  if (mask) { mask.classList.remove('open'); document.body.style.overflow = ''; }
}

/* ---------- 滚动进场动画 ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: .12 });
  els.forEach(e => io.observe(e));
}

/* ---------- 通用：图文横滑（箭头翻页，无滚动条） ---------- */
function initSliders() {
  document.querySelectorAll('[data-slider]').forEach(slider => {
    const track = slider.querySelector('.slider-track');
    if (!track) return;
    const slides = track.children.length;
    let idx = 0;
    const prev = slider.querySelector('.slider-prev');
    const next = slider.querySelector('.slider-next');
    function go(n) {
      idx = (n + slides) % slides;
      track.style.transform = `translateX(-${idx * 100}%)`;
      const dots = slider.querySelectorAll('.slider-dot');
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }
    if (prev) prev.addEventListener('click', () => go(idx - 1));
    if (next) next.addEventListener('click', () => go(idx + 1));
    slider.querySelectorAll('.slider-dot').forEach((d, i) => d.addEventListener('click', () => go(i)));
    // 自动轮播
    if (slider.dataset.auto === '1') {
      setInterval(() => go(idx + 1), 5200);
    }
  });
}

/* ---------- 通用：标签筛选 ---------- */
function initFilters() {
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const btns = group.querySelectorAll('[data-filter]');
    const targetSel = group.dataset.filterGroup;
    const items = document.querySelectorAll(targetSel);
    btns.forEach(btn => btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.dataset.filter;
      items.forEach(item => {
        const show = val === 'all' || (item.dataset.cat || '').split(',').includes(val);
        item.style.display = show ? '' : 'none';
      });
    }));
  });
}

/* ---------- 通用：横向卡片左右滑动（无滚动条） ---------- */
function initCardScroller() {
  document.querySelectorAll('[data-cardscroll]').forEach(box => {
    const track = box.querySelector('.cardscroll-track');
    const prev = box.querySelector('.cs-prev');
    const next = box.querySelector('.cs-next');
    if (!track) return;
    const step = track.querySelector('.cs-item')?.offsetWidth + 20 || 280;
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step, behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: step, behavior: 'smooth' }));
  });
}

/* ---------- 页面初始化入口 ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initReveal();
  initSliders();
  initFilters();
  initCardScroller();
});

/* ---------- 工具：生成渐变占位图样式 ---------- */
function gradientFor(seed, type) {
  const palettes = {
    navy: ['#16233f', '#2b4270'], orange: ['#f58220', '#ffb26b'],
    green: ['#00a86b', '#7ddcb6'], warm: ['#fff0df', '#fbdcc0'],
    blue: ['#3b82f6', '#93c5fd'], mixed: ['#16233f', '#f58220']
  };
  let hash = 0;
  for (let i = 0; i < String(seed).length; i++) hash += String(seed).charCodeAt(i);
  const keys = Object.keys(palettes);
  const p = palettes[type] || palettes[keys[hash % keys.length]];
  return `background:linear-gradient(135deg,${p[0]},${p[1]})`;
}
