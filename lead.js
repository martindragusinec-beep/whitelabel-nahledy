// Dvoukrokový formulář. Klepnutí na odpověď rovnou posune na kontakt. Odesílá jen s vyplněným <meta name="lead-url">, jinak běží jako náhled.
{
const cs=document.documentElement.lang!='de',D=document;
const T=cs?{s:'Krok {n} ze 2',h2:'Kam se vám máme ozvat?',name:'Jméno',tel:'Telefon',mail:'E-mail',toMail:'Radši e-mailem',toTel:'Radši telefonem',back:'Změnit odpověď',you:'Vybráno',done:'Děkujeme, máme to',at:'Kontakt',rdy:'Připravte si',eT:'Zadejte telefon, třeba 777 123 456.',eM:'Zadejte e-mail ve tvaru jmeno@domena.cz.',eN:'Napište, jak vás máme oslovit.',pv:'Vaše údaje použijeme jen k vyřízení téhle poptávky. <a href="{pv}" target="_blank" rel="noopener">Ochrana údajů</a>',demo:'Náhled webu: nic se neodeslalo ani neuložilo.',x:'Zavřít formulář',send:'Odesílám',fail:'Odeslání se nepovedlo. Zkuste to znovu, nebo zavolejte na {tel}.',ck:'Smíme měřit, která reklama vás přivedla? Web funguje i bez toho.',yes:'Povolit měření',no:'Nepovolit'}
:{s:'Schritt {n} von 2',h2:'Wie erreichen wir Sie?',name:'Name',tel:'Telefon',mail:'E-Mail',toMail:'Lieber per E-Mail',toTel:'Lieber per Telefon',back:'Antwort ändern',you:'Gewählt',done:'Danke, Ihre Anfrage ist da',at:'Kontakt',rdy:'Bitte bereithalten',eT:'Bitte geben Sie Ihre Telefonnummer ein.',eM:'Bitte geben Sie eine gültige E-Mail-Adresse ein.',eN:'Bitte geben Sie Ihren Namen ein.',pv:'Wir nutzen Ihre Daten nur für diese Anfrage. <a href="{pv}" target="_blank" rel="noopener">Datenschutz</a>',demo:'Vorschau: Es wurde nichts gesendet oder gespeichert.',x:'Formular schließen',send:'Wird gesendet',fail:'Das Senden hat nicht geklappt. Bitte versuchen Sie es erneut oder rufen Sie an: {tel}.',ck:'Dürfen wir messen, über welche Anzeige Sie kommen? Die Seite funktioniert auch ohne.',yes:'Messung erlauben',no:'Ablehnen'};
const nb=s=>cs?s.replace(/(^|\s)([aikosuvz]) /gi,'$1$2\u00a0'):s,touch=matchMedia('(pointer:coarse)').matches;
// Měření: kroky formuláře bez osobních údajů, připravené pro Tag Manager
const meta=n=>D.querySelector(`meta[name="${n}"]`)?.content||'',URL_=meta('lead-url'),GTM=meta('gtm-id');
// Časově omezené slevy a termíny po datu samy zmizí, nebo se přepíšou na text z data-pak
const dnes=new Date().toLocaleDateString('sv');D.querySelectorAll('[data-do]').forEach(e=>{if(dnes>e.dataset.do)e.dataset.pak!=null?e.textContent=e.dataset.pak:e.remove()});
const track=(event,x)=>(window.dataLayer=window.dataLayer||[]).push({event,...x});
const hero=D.querySelector('form.lead'),dlg=D.createElement('dialog');dlg.className='dlg';dlg.setAttribute('aria-label',hero.dataset.h);
dlg.innerHTML=`<button type="button" class="x" aria-label="${T.x}">×</button><form class="lead" novalidate></form>`;Object.assign(dlg.lastChild.dataset,hero.dataset);D.body.append(dlg);
let ctx='',volba='';const F=[...D.querySelectorAll('form.lead')],api=new Map();
F.forEach((f,i)=>{
 let pick='',mail=false,over={};const d=f.dataset;f.noValidate=true;
 const $=s=>f.querySelector(s);
 const showCtx=()=>{const c=$('.cx');if(c){c.hidden=!ctx;c.textContent=nb(ctx)}};
 const go=(n,foc)=>{$('.a').hidden=n==2;$('.b').hidden=n==1;$('.st').textContent=T.s.replace('{n}',n);$('.pg span').style.width=n*50+'%';$('.fh').textContent=n==1?nb(d.h):nb(over.h2||T.h2);$('.go').textContent=nb(over.cta||d.cta);$('.pk').textContent=T.you+': '+pick;
  f.querySelectorAll('.opts button').forEach(b=>b.setAttribute('aria-pressed',b.textContent==pick));
  if(foc){(touch?$('.fh'):n==2?$('.k input'):$('.opts button')).focus({preventScroll:true});if(f.getBoundingClientRect().top<0)f.scrollIntoView({block:'start'})}};
 const err=(l,m)=>{const inp=l.querySelector('input');l.querySelector('.er').textContent=m||'';m?inp.setAttribute('aria-invalid','true'):inp.removeAttribute('aria-invalid');return !m};
 const kontakt=()=>{const l=$('.k'),inp=l.querySelector('input');l.querySelector('.lb').textContent=mail?T.mail:T.tel;inp.type=mail?'email':'tel';inp.autocomplete=mail?'email':'tel';inp.value='';$('.sw').textContent=mail?T.toTel:T.toMail;err(l)};
 const build=()=>{f.innerHTML=`<h2 class="fh" tabindex="-1"></h2><div class="pg"><span></span></div><p class="st" aria-live="polite"></p><p class="cx" hidden></p>
 <div class="a"><p class="q">${nb(d.q)}</p><div class="opts">${d.o.split('|').map(o=>`<button type="button">${nb(o)}</button>`).join('')}</div><p class="note">${nb(d.p)}</p></div>
 <div class="b" hidden><p class="pk"></p><label class="fld k"><span class="lb"></span><input id="k${i}" aria-describedby="ek${i}"><span class="er" id="ek${i}"></span></label><button type="button" class="ln sw"></button><label class="fld n"><span class="lb">${T.name}</span><input id="n${i}" autocomplete="name" aria-describedby="en${i}"><span class="er" id="en${i}"></span></label><input class="hp" name="web2" tabindex="-1" autocomplete="off" aria-hidden="true" hidden><button class="btn go"></button><p class="note when">${nb(d.w)}</p><p class="note">${T.pv.replace('{pv}',d.pv)}</p><button type="button" class="ln back">${T.back}</button></div>`;
  $('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;pick=b.textContent;over={};track('lead_krok',{odpoved:pick});go(2,1);prenes(pick,f)};
  $('.back').onclick=()=>go(1,1);$('.sw').onclick=()=>{mail=!mail;kontakt();$('.k input').focus()};
  f.querySelectorAll('.fld input').forEach(x=>x.oninput=()=>err(x.closest('.fld')));kontakt();go(1);showCtx()};
 build();
 f.onsubmit=async e=>{e.preventDefault();if(!$('.k')||$('.go').disabled)return;const v=$('.k input').value.trim(),n=$('.n input').value.trim(),dg=v.replace(/\D/g,'').length;
  const a=err($('.k'),mail?(/^\S+@\S+\.\S{2,}$/.test(v)?'':T.eM):(dg>=(cs?9:6)&&dg<16&&!/[a-z]/i.test(v)?'':T.eT)),b=err($('.n'),n?'':T.eN);
  if(!a||!b){f.querySelector('[aria-invalid]').focus();return}
  if(URL_){const g=$('.go'),t=g.textContent;g.disabled=true;g.textContent=T.send;$('.fail')?.remove();
   try{const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({web:D.title,otazka:d.q,odpoved:pick,doplneni:ctx,kontakt:v,jmeno:n,zdroj:location.search.slice(0,500),stranka:location.origin+location.pathname,web2:$('.hp').value})});if(!r.ok)throw 0}
   catch{g.disabled=false;g.textContent=t;g.insertAdjacentHTML('afterend',`<p class="er fail" role="alert">${T.fail.replace('{tel}',d.tel)}</p>`);return}}
  track('lead_odeslano',{odpoved:pick,zdroj:location.search});
  f.innerHTML=`<h2 class="fh" tabindex="-1">${T.done}</h2><p class="when">${nb(mail?d.wm:d.w)}</p><dl><dt>${T.at}</dt><dd class="v"></dd><dt>${T.rdy}</dt><dd>${nb(over.r||d.r)}</dd></dl>${URL_?'':`<p class="note">${T.demo}</p>`}`;
  f.querySelector('.v').textContent=v;f.querySelector('.fh').focus({preventScroll:true});if(f.getBoundingClientRect().top<0)f.scrollIntoView()};
 api.set(f,{showCtx,sync:p=>{if($('.k')&&!$('.a').hidden){pick=p;over={};go(2)}},open:o=>{if(!$('.k'))build();over=o||{};if(over.pick||volba){pick=over.pick||volba;go(2)}else go(1);showCtx()}});
});
// Odpověď platí pro celou stránku: formuláře pod místem, kde člověk vybral, už čekají na kontakt. Ty nad ním se nemění, aby stránka neposkočila.
function prenes(p,od){volba=p;api.forEach((a,f)=>{if(f!=od&&!f.closest('dialog')&&od.compareDocumentPosition(f)&4)a.sync(p)})}
// Otázka uprostřed stránky otevře rovnou krok s kontaktem
D.querySelectorAll('.mq .opts button').forEach(b=>b.onclick=()=>{const p=b.textContent;track('lead_krok',{odpoved:p,misto:'stred'});prenes(p,b);if(!dlg.showModal)return hero.scrollIntoView();api.get(dlg.querySelector('form')).open({pick:p});dlg.showModal();dlg.querySelector('.fh').focus()});
// Reklama na konkrétní odpověď: ?o=1 až ?o=4 ji rovnou vybere
{const p=hero.querySelectorAll('.opts button')[new URLSearchParams(location.search).get('o')-1]?.textContent;if(p){volba=p;api.forEach((a,f)=>f.closest('dialog')||a.sync(p))}}
// Výsledek nástroje se přidá k poptávce
window.leadCtx=x=>{ctx=x;api.forEach(a=>a.showCtx())};
// Tlačítka na stránce otevřou formulář na místě, člověk neztratí, kde četl
D.addEventListener('click',e=>{const a=e.target.closest('a[href="#form"]');if(!a||!dlg.showModal)return;e.preventDefault();const x=a.dataset;if(x.ctx)leadCtx(x.ctx);api.get(dlg.querySelector('form')).open({pick:x.pick,h2:x.h2,cta:x.cta,r:x.r});track('lead_otevreno',{tlacitko:a.textContent.trim()});dlg.showModal();dlg.querySelector('.fh').focus()});
dlg.onclick=e=>{if(e.target==dlg||e.target.closest('.x'))dlg.close()};
D.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input');r.oninput=()=>b.style.setProperty('--x',r.value+'%')});
// Banner, který slibuje nástroj nebo cenu, otevře web rovnou u nich: ?k=nastroj, ?k=cena
const k=new URLSearchParams(location.search).get('k'),nas=[...D.querySelectorAll('main .calc,main .fr,main .pick,main .ck,main input[type=range]')].filter(e=>!e.closest('.ba,form')),cil=k=='cena'?D.querySelector('main .calc,main .fr'):k=='nastroj'?nas[0]:null;if(cil)addEventListener('load',()=>cil.closest('section').scrollIntoView());
// Lišta s výzvou se ukáže, jen když není vidět žádný formulář na stránce
const s=D.querySelector('.sticky'),vis=new Set();
if(s){const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));s.classList.toggle('on',!vis.size)});F.forEach(f=>f.closest('dialog')||io.observe(f));D.querySelectorAll('.mq').forEach(m=>io.observe(m))}
// Tag Manager se načte až po souhlasu a jen když je vyplněné <meta name="gtm-id">
if(GTM){const load=()=>{track('gtm.js',{'gtm.start':Date.now()});const x=D.createElement('script');x.async=true;x.src='https://www.googletagmanager.com/gtm.js?id='+GTM;D.head.append(x)};const c=localStorage.getItem('mereni');
if(c=='ano')load();else if(c!='ne'){const b=D.createElement('div');b.className='souhlas';b.innerHTML=`<p>${T.ck}</p><button>${T.yes}</button><button>${T.no}</button>`;D.body.append(b);b.querySelectorAll('button').forEach((k,i)=>k.onclick=()=>{localStorage.setItem('mereni',i?'ne':'ano');if(!i)load();b.remove()})}}
}
