// SOHA の動き（4つだけ）
// 1つ目: メニューの開け閉め  2つ目: スクロールで出す＋最初の画面のスマホをまっすぐにする
// 3つ目: 画面下の相談ボタンの出し入れ  4つ目: 実績の画面見本の「1 / 3」表示
// JavaScriptが動かなくても、文字とリンクは全部見えるように作っています。
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* ---------- 1つ目: 全画面メニュー ---------- */
  var button = document.querySelector('.menu-button');
  var nav = document.getElementById('site-nav');

  function setOpen(open) {
    if (!button || !nav) return;
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    root.classList.toggle('menu-open', open);
    document.body.classList.toggle('is-locked', open);
    updateFloat();
  }

  if (button && nav) {
    button.addEventListener('click', function () {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });
    // メニューの中のリンクを押したら閉じる
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    // Escキーで閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        button.focus();
      }
    });
  }

  /* ---------- 2つ目: スクロールでふわっと出す ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    root.classList.add('motion');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  /* ---------- 3つ目: 画面下の相談ボタン ---------- */
  // 最初の画面（または冒頭）を過ぎたら出し、締めの相談ボタンが見えたら隠す
  var floatCta = document.querySelector('.float-cta');
  var floatLink = floatCta && floatCta.querySelector('a');
  var start = document.getElementById('top');
  var contact = document.getElementById('contact');
  var ticking = false;
  var hero = document.querySelector('.hero');

  // 最初の画面をスクロールするほど、傾いたスマホ画面がまっすぐになる
  function updateHero() {
    if (!hero || reduce) return;
    var r = hero.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.7)));
    hero.style.setProperty('--hero-p', p.toFixed(3));
  }

  // ページ全体をつなぐ金茶の線を、スクロールの進み具合で伸ばす
  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    root.style.setProperty('--scroll-p', p.toFixed(3));
  }

  function updateFloat() {
    ticking = false;
    updateProgress();
    if (!floatCta || !start || !contact) return;
    var passedStart = start.getBoundingClientRect().bottom < 0;
    var beforeContact = contact.getBoundingClientRect().top > window.innerHeight;
    var menuOpen = root.classList.contains('menu-open');
    var show = passedStart && beforeContact && !menuOpen;
    floatCta.classList.toggle('is-shown', show);
    floatCta.setAttribute('aria-hidden', String(!show));
    if (floatLink) floatLink.tabIndex = show ? 0 : -1;
  }

  if (floatCta) {
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(function () { updateFloat(); updateHero(); });
      }
    }, { passive: true });
    window.addEventListener('resize', function () { updateFloat(); updateHero(); });
    updateFloat();
    updateHero();
  }

  /* ---------- 4つ目: 実績の画面見本の「1 / 3」 ---------- */
  document.querySelectorAll('.shots').forEach(function (shots) {
    var track = shots.querySelector('.shots__track');
    var now = shots.querySelector('.shots__now');
    if (!track || !now) return;
    track.addEventListener('scroll', function () {
      var item = track.querySelector('li');
      if (!item) return;
      var step = item.getBoundingClientRect().width; // 画像どうしのすき間は無し
      now.textContent = String(Math.round(track.scrollLeft / step) + 1);
    }, { passive: true });
  });
})();
