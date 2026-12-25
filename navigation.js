(() => {
  const data = window.x13LocaleData;
  data.words['菜单'] = ['Menu','メニュー','메뉴','Menu','เมนู','Menu','Menu','Меню'];
  Object.assign(data.traditional, {'单':'單','菜':'菜'});
  function dismiss(event) {
    const menu = document.querySelector('#sections[open]');
    if (!menu) return;
    if (event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus({preventScroll:true});
    } else if (!menu.contains(event.target) || event.target.closest('#sections a')) {
      menu.open = false;
    }
  }
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss(event);
  });
})();
