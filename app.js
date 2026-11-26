(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const d=$('input[type=date]'); if(d){const t=new Date();t.setDate(t.getDate()+1);d.value=t.toISOString().slice(0,10);}
  function syncBaby(){const b=$('input[name=svc][value=baby]');const x=$('.baby-extra');if(b&&x)x.classList.toggle('show',b.checked);
    $$('.chip').forEach(c=>c.classList.toggle('on',$('input',c).checked));}
  $$('input[name=svc]').forEach(i=>i.addEventListener('change',syncBaby)); syncBaby();
  window.pickBaby=function(){const b=$('input[name=svc][value=baby]'); if(b){b.checked=true;syncBaby();}};
  window.mamaMatch=function(e){e.preventDefault();
    const sel=$$('input[name=svc]:checked').map(i=>i.value); const res=$('.match-result');
    let cards=$$('.helper').filter(h=>!sel.length||sel.some(s=>h.dataset.cats.includes(s)));
    if(!cards.length)cards=$$('.helper');
    const names=cards.slice(0,3).map(h=>'<li><b>'+$('h3',h).textContent+'</b><span>'+$('.tags',h).textContent.trim().split(/\s+/).slice(0,2).join('・')+'</span></li>').join('');
    res.innerHTML='<p class="res-title">✨ 為你找到 '+cards.length+' 位合適的媽媽（範例結果）</p><ul>'+names+'</ul><a href="#helpers">查看全部人選 →</a>';
    res.classList.add('show'); return false;};
  // helper filter
  let f='all',q='';
  function apply(){$$('.helper').forEach(h=>{const ok=(f==='all'||h.dataset.cats.includes(f))&&(!q||h.textContent.toLowerCase().includes(q));h.style.display=ok?'':'none';});}
  $$('.fchip').forEach(b=>b.addEventListener('click',()=>{$$('.fchip').forEach(x=>x.classList.remove('on'));b.classList.add('on');f=b.dataset.f;apply();}));
  const hs=$('.js-hsearch'); if(hs)hs.addEventListener('input',()=>{q=hs.value.trim().toLowerCase();apply();});
  // PWA install
  let deferred=null; window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;});
  const tip=$('.install-tip');
  $$('.js-install').forEach(b=>b.addEventListener('click',async()=>{ if(deferred){deferred.prompt();deferred=null;} else if(tip) tip.hidden=false; }));
  $$('.js-tip-close').forEach(b=>b.addEventListener('click',()=>tip.hidden=true));
  if(tip)tip.addEventListener('click',e=>{if(e.target===tip)tip.hidden=true;});
  // tabbar active (v5)
  $$('.tabbar a').forEach(a=>a.addEventListener('click',()=>{$$('.tabbar a').forEach(x=>x.classList.remove('on'));a.classList.add('on');}));
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
