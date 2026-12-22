(() => {
  const el = id => document.getElementById(id);
  const nav = el('menu'), toggle = el('toggle');
  function menu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open ? 'メニューを閉じる':'メニューを開く');
  }
  toggle.addEventListener('click', () => {
    menu(!nav.classList.contains('open'));
    if (nav.classList.contains('open')) nav.querySelector('a').focus();
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) menu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      menu(false);
      toggle.focus();
    }
  });
  const visits = [...document.querySelectorAll('.visits button')];
  const scores = [6,9,12,14];
  visits.forEach((visit,i) => visit.addEventListener('click',() => {
    visits.forEach((button,j) => button.setAttribute('aria-pressed', String(i === j)));
    el('when').textContent = visit.textContent;
    el('value').textContent = scores[i];
    el('delta').textContent = i ? '前回比 ＋' + (scores[i] - scores[i-1]) + '点' : '初回の記録';
  }));
  const dialog = document.querySelector('dialog');
  el('open-screen').addEventListener('click',()=>dialog.showModal());
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  el('year').textContent = new Date().getFullYear();
})();
