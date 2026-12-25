(() => {
  const data = window.x13LocaleData;
  data.words['十三席收益测算']= ["13-seat income calculator","13席の収益試算","13개 좌석 수익 계산","Ước tính thu nhập 13 ghế","ประมาณรายได้ 13 ที่นั่ง","Anggaran hasil 13 kerusi","Estimasi pendapatan 13 kursi","Расчёт дохода 13 участников"];
  Object.assign(data.traditional,{'测':'測'});
  data.words['菜单'] = ['Menu','メニュー','메뉴','Menu','เมนู','Menu','Menu','Меню'];
  Object.assign(data.traditional, {'单':'單','菜':'菜'});
  function dismiss(event) {
    const menu = document.querySelector('#sections[open]');
    if (!menu) return;
    if (event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus({preventScroll:true});
    } else if (!menu.contains(event.target) || (event.type === 'click' && event.target.closest('#sections a'))) {
      menu.open = false;
    }
  }
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss(event);
  });
})();
{
  const headerObserver = new MutationObserver(() => {
    const header = document.querySelector('header');
    if (!header) return;
    headerObserver.disconnect();
    const syncOffset = () => {
      document.documentElement.style.scrollPaddingTop = (header.offsetHeight + 10) + 'px';
    };
    syncOffset();
    new ResizeObserver(syncOffset).observe(header);
  });
  headerObserver.observe(document.body, {childList:true,subtree:true});
}
