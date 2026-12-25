(() => {
'use strict';
const {words, traditional, flags}=window.x13LocaleData;
words['一图看懂收益']=['Earnings guide','収益図解','수익 도표','Sơ đồ thu nhập','ภาพรวมรายได้','Carta hasil','Bagan hasil','Схема дохода'];
Object.assign(traditional,{'图':'圖','懂':'懂','收':'收','益':'益'});
words['是否确认退出？']=['Sign out?','ログアウトしますか？','로그아웃하시겠어요?','Bạn muốn đăng xuất?','ยืนยันการออกจากระบบหรือไม่','Log keluar?','Keluar dari akun?','Выйти из аккаунта?'];
words['取消']=['Cancel','キャンセル','취소','Hủy','ยกเลิก','Batal','Batal','Отмена'];
words['确认退出']=['Sign out','ログアウト','로그아웃','Đăng xuất','ออกจากระบบ','Log keluar','Keluar','Выйти'];
Object.assign(traditional,{'确':'確','认':'認'});
words['PoB 交易引擎介绍 ↗']=['PoB engine guide ↗','PoB 取引エンジン ↗','PoB 거래 엔진 안내 ↗','Cơ chế PoB ↗','กลไก PoB ↗','Panduan PoB ↗','Panduan PoB ↗','Механизм PoB ↗'];
traditional['绍']='紹';
const locales=['en','ja','ko','vi','th','ms','id','ru','zh-HK','zh-CN'];
const names=['English','日本語','한국어','Tiếng Việt','ไทย','Bahasa Melayu','Bahasa Indonesia','Русский','繁體中文','简体中文'];
const key='xdao13.language';
let lang='en';
try {const prev=localStorage.getItem(key);if(locales.includes(prev)) lang=prev} catch {}
const chinese=/[\u3400-\u9fff]/;
const pattern=new RegExp(Object.keys(words).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu');
function translate(s){
 if(!chinese.test(s)&&!Object.hasOwn(words,s.trim()))return s;
 if(lang==='zh-CN')return s;
 if(lang==='zh-HK')return s.replace(/对战/g,'對戰').replace(/钱包/g,'錢包').replace(/账户/g,'帳戶').replace(/绑定/g,'綁定').replace(/登录/g,'登入').replace(/数据/g,'數據').replace(/用户/g,'用戶').replace(/链接/g,'連結').replace(/信息/g,'資訊').replace(/分红/g,'分紅').replace(/后/g,'後').replace(/里/g,'裡').replace(/[\u3400-\u9fff]/g,c=>traditional[c]||c);
 const i=locales.indexOf(lang),k=s.trim();
 if(Object.hasOwn(words,k))return s.replace(k,()=>words[k][i]);
 return s.replace(/([\d.]+) 万美元/g,(_,v)=>'$'+Math.round(v*10000).toLocaleString('en-US'))
 .replace(/\$([\d.]+)(万|亿)/g,(_,v,u)=>'$'+Math.round(Number(v)*(u==='万'?1e4:1e8)).toLocaleString('en-US'))
 .replace(pattern,k=>words[k][i]);
}
window.x13Translate=translate;
const original=new WeakMap();
const attrs=['aria-label','alt','title','placeholder'];
const picker=document.createElement('div');
picker.id='x13Lang';
const trigger=document.createElement('button');
const menu=document.createElement('div');
trigger.type='button';trigger.setAttribute('aria-controls','x13Options');
menu.id='x13Options';menu.hidden=true;
picker.append(trigger,menu);
function flag(i){
 if(locales[i]==='zh-CN')return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#d9212d"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" style="fill:white;stroke:none;font:700 66px sans-serif;letter-spacing:0">简</text></svg>';
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#fff"/>'+flags[(i+1)%flags.length]+'</svg>'}
function positionMenu(){
 if(menu.hidden)return;
 const rect=picker.getBoundingClientRect(), view=window.visualViewport;
 const width=Math.min(view?.width || innerWidth,document.documentElement.clientWidth);
 const edge=(view?.offsetLeft || 0)+12;
 const available=Math.max(0,width-24);
 menu.style.maxWidth=available+'px';
 const left=Math.max(edge,Math.min(rect.right-menu.offsetWidth,edge+available-menu.offsetWidth));
 menu.style.left=(left-rect.left)+'px';
 const bottom=(view?.offsetTop || 0)+(view?.height || innerHeight);
 menu.style.maxHeight=Math.max(0,bottom-rect.bottom-20)+'px';
}
window.visualViewport?.addEventListener('resize',positionMenu);
window.visualViewport?.addEventListener('scroll',positionMenu);
function expand(open){
 menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open));
 if(open){
  positionMenu();
  const selected=menu.querySelector('[aria-pressed=true]');selected.focus({preventScroll:true});menu.scrollTop=Math.max(0,selected.offsetTop-menu.clientHeight/2);
 }
}
function locate(){
 const target=document.querySelector('header .line,header>div:not(.brand)');
 if(!document.querySelector('header')){if(!picker.isConnected)document.body.append(picker);return}
 if(target && picker.parentNode!==target){
  expand(false);
  target.insertBefore(picker,target.querySelector('.daoJump,#back'));
 }
}
function localize(node){
 if(node.nodeType===3){
  const s=node.data,old=original.get(node);
  if(!old&&!chinese.test(s)&&!Object.hasOwn(words,s.trim()))return;
  const src=old&&old.out===s?old.src:s;
  const out=translate(src);
  original.set(node,{src,out});
  if(s!==out)node.data=out;
  return;
 }
 if(node.nodeType!==1||node===picker||node.matches('script,style,template,noscript,svg path,svg use,svg defs'))return;
 for(const a of attrs){
  const attr=node.getAttributeNode(a);
  if(!attr)continue;
  const old=original.get(attr),src=old&&old.out===attr.value?old.src:attr.value,out=translate(src);
  original.set(attr,{src,out});
  if(attr.value!==out)attr.value=out;
 }
 if(node.matches('a[href*="tapedog.xyz/eu-mint.html"]')){
  const url=new URL(node.href);
  url.searchParams.set('lang',lang.startsWith('zh')?'zh':['ja','ko','vi'].includes(lang)?lang:'en');
  node.href=url.href;
 }
 for(const child of node.childNodes)localize(child);
}
function observe(){observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs})}
const observer=new MutationObserver(records=>{
 observer.disconnect();
 try{
  for(const r of records){
   if(!r.target.isConnected||picker.contains(r.target)||r.target.closest?.('#pcb,.filament,.joinLines'))continue;
   if(r.type==='childList'){for(const n of r.addedNodes)if(n.isConnected)localize(n)}
   else localize(r.target);
  }
  locate();
 }finally{observe()}
});
const title=document.title;
function apply(){
 observer.disconnect();
 document.documentElement.lang=lang;
 document.documentElement.style.setProperty('--self',JSON.stringify(translate('本人')));
 document.title=translate(title);
 const i=locales.indexOf(lang);
 trigger.innerHTML=flag(i);trigger.setAttribute('aria-label',translate('语言')+' · '+names[i]);trigger.title=names[i];
 [...menu.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(b.lang===lang)));
 expand(false);locate();localize(document.body);observe();
}
for(const j of [8,9,0,1,2,3,4,5,6,7]){
 const b=document.createElement('button');
 b.type='button';b.lang=locales[j];b.innerHTML=flag(j)+'<span>'+names[j]+'</span>';
 b.onclick=()=>{lang=locales[j];try{localStorage.setItem(key,lang)}catch{}apply();trigger.focus({preventScroll:true})};
 menu.append(b);
}
trigger.onclick=()=>expand(menu.hidden);
document.addEventListener('pointerdown',e=>{if(!picker.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){expand(false);trigger.focus()}});
window.addEventListener('resize',()=>expand(false));
window.addEventListener('pageshow',event=>{if(event.persisted){try{const saved=localStorage.getItem(key);if(saved!==lang&&locales.includes(saved)){lang=saved;apply()}}catch{}}});
window.addEventListener('storage',e=>{if(e.key===key){lang=locales.includes(e.newValue)?e.newValue:'en';apply()}});
apply();
})();
