'use strict';
function calculate(volume,paid,people){
 const network=volume*100,fee=network*.05;
 const allocation=[20,18,14,12,10,10,10,3,3].map(p=>fee*p/100);
 const pool=allocation[7],equal=pool*.3/13,weighted=pool*.7/13;
 const third=allocation[1]/3;
 const parts=[equal+weighted,volume*.007,allocation[4]/100,third/100,volume*paid*.0015/13,third/people];
 const day=parts.reduce((a,b)=>a+b,0);
 return {network,fee,allocation,pool,equal,weighted,third,parts,day,month:day*30};
}
if(typeof module!=='undefined')module.exports=calculate;
else (()=>{
 const $=id=>document.getElementById(id),num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2}),cash=n=>'$'+num(n);
 const names='白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼 蛇夫'.split(' ').map(n=>n+'座');
 const ids=names.map((_,i)=>String(i+1).padStart(3,'0'));
 const colors=['#4eeea8','#fbd279','#7ed1ff','#ce9bff','#fe997c','#45d4ce','#ff90bb','#a8c96f','#8a9eff'];
 const labels=['席位分成','自营主理人','主理人平分','主理人分红','推广佣金','推广人分红'];
 const recipients=['基金会运营','全网分红池','俱乐部主理人','国库','主理人平分','Tapeup 蓄水池','全网对战抽奖池','XDAO13','网体推广人'];
 const face=i=>'<span aria-hidden="true" class="face" style="background-image:url(./'+ids[i]+'.webp)"></span>';
 const dot=i=>'<span class="dot" style="background:'+colors[i]+'"></span>';
 const row=(cells,tag='td')=>'<tr>'+cells.map(x=>'<'+tag+'>'+x+'</'+tag+'>').join('')+'</tr>';
 const table=(head,body,foot)=>'<table><thead>'+row(head,'th')+'</thead><tbody>'+body.join('')+'</tbody>'+(foot?'<tfoot>'+row(foot)+'</tfoot>':'')+'</table>';
 const bar=values=>'<div class="bar" aria-hidden="true">'+values.map((v,i)=>'<div style="flex:'+v+';background:'+colors[i]+'"></div>').join('')+'</div>';
 let selected=Math.max(0,ids.indexOf(location.hash.slice(1)));
 $('seats').innerHTML=names.map((n,i)=>'<button data-seat="'+i+'">'+face(i)+'<span>'+n+'</span></button>').join('');
 function select(i,scroll){
  selected=i;
  $('selected').innerHTML=face(i)+'<div><small>XDAO13 / '+ids[i]+'</small><br><b>'+names[i]+'</b></div>';
  [...$('seats').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
  [...$('totals').querySelectorAll('tbody tr')].forEach((r,k)=>r.classList.toggle('active',k===i));
  if(scroll){history.replaceState(null,'','#'+ids[i]);$('income').scrollIntoView({block:'start'})}
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-seat]');if(b)select(Number(b.dataset.seat),true)});
 const fields=['volume','paid','people'].map($);
 function read(el){return Math.max(+el.min,Math.min(+el.max,Math.floor(+el.value||0)))}
 function render(){
 const [v,p,h]=fields.map(read);
 const {network,fee,allocation,pool,equal,weighted,third,parts,day,month}=calculate(v,p,h);
 $('daily').textContent=cash(day);$('monthly').textContent=cash(month);
 const formulas=[cash(pool)+' ÷ 13',cash(v)+' × 0.7%',cash(allocation[4])+' ÷ 100',cash(third)+' ÷ 100',cash(v)+' × '+p+' × 0.15% ÷ 13',cash(third)+' ÷ '+num(h)];
 $('components').innerHTML=bar(parts)+table(['收益明细','每日','每月'],parts.map((a,i)=>row([dot(i)+'<span>'+labels[i]+'</span><em>'+formulas[i]+'</em>',cash(a),cash(a*30)])));
 const alt=calculate(v,13,h);
 $('comparison').hidden=p===13;
 $('comparison').innerHTML='<span>仅 1 家计推广佣金时</span> · '+cash(alt.day)+' / <span>每日</span> · '+cash(alt.month)+' / <span>每月</span>';
 const block=(name,n,f)=>'<div><span>'+name+'</span><strong>'+cash(n)+'</strong><p>'+f+'</p></div>';
 $('flow').innerHTML=block('单家日手续费',v*.05,cash(v)+' × 5%')+block('全网日流水',network,cash(v)+' × 100')+block('每席日流水',network/13,cash(network)+' ÷ 13')+block('全网日手续费',fee,cash(network)+' × 5%')+block('每日席位池',pool,cash(fee)+' × 3% = '+cash(network)+' × 0.15%')+block('每席每日分成',parts[0],'30% ÷ 13 → '+cash(equal)+'　＋　70% × 1/13 → '+cash(weighted));
 const rates=[20,18,14,12,10,10,10,3,3];
 $('distribution').innerHTML=bar(rates)+table(['分配对象','占手续费','占流水','每日'],allocation.map((a,i)=>row([dot(i)+'<span>'+recipients[i]+'</span>',rates[i]+'%',rates[i]/20+'%',cash(a)])),['合计','100%','5%',cash(fee)]);
 $('dividends').innerHTML=table(['分配对象','占流水','每日'],['主理人分红','推广人分红','持币分红'].map(n=>row([n,'0.3%',cash(third)])),['合计','0.9%',cash(allocation[1])]);
 const owner=parts.slice(0,4).reduce((a,b)=>a+b,0);
 $('role').innerHTML='<br><h2>身份对比</h2>'+table(['收益明细','每日','每月'],[['席位与主理人',owner],['推广人增量',parts[4]+parts[5]]].map(([s,a])=>row([s,cash(a),cash(a*30)])),['合计',cash(day),cash(month)]);
 $('totals').innerHTML=table(['星座席位','每席目标','每日','每月'],names.map((n,i)=>row(['<button data-seat="'+i+'">'+n+'</button>',10,cash(day),cash(month)])),['合计','130',cash(day*13),cash(month*13)]);
 select(selected,false);
 }
 fields.forEach(el=>{el.oninput=render;el.onchange=()=>{el.value=read(el);render()}});
 $('reset').onclick=()=>{fields.forEach(el=>el.value=el.defaultValue);render()};
if(document.referrer && history.length>1){
  const from=new URL(document.referrer);
  if(from.origin===location.origin && ['/', '/index.html'].includes(from.pathname)){
    for(const link of document.querySelectorAll('header .brand,#back')){
      link.onclick=e=>{e.preventDefault();history.back()};
    }
  }
}
 document.querySelector('a[href="#income"]').onclick=e=>{
   e.preventDefault();
   $('income').scrollIntoView();
 };
 render();
})();
