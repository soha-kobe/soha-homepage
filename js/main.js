// スマホのメニュー開閉だけ
(function () {
  var button = document.querySelector('.menu-button');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  // JSが動いたときだけメニューを畳む（動かないときは最初から見えている）
  document.documentElement.classList.add('js');

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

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

  // 画面が広くなったら（向きを変えたときなど）閉じた状態に戻す
  window.matchMedia('(min-width: 768px)').addEventListener('change', function () {
    setOpen(false);
  });
})();
