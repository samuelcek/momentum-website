/* Money Check: logika hry. Obsah je v money-check-data.js, odznaky v money-check-badges.js. Nic se nikam neodesílá. */
(function(){
'use strict';
const app=document.getElementById('mc');
if(!app||typeof MONEY_CHECK==='undefined')return;
const D=MONEY_CHECK,KEY='momentum-money-check',GAME_URL='https://momentumassociation.cz/lab/money-check/',LOGO='/images/logo-t.png',ART='/images/lab/money-check.svg';
const root=document.documentElement,L=()=>root.lang==='en'?'en':'cs';
const still=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};

/* ---------- texts of the interface ---------- */
const UI={
cs:{h:'Money Check',lead:'Poznáš drahou splátku, falešnou zprávu nebo slevu, která se nevyplatí?',facts:['15 situací','Bez časového limitu','Kalkulačka povolena'],
 pick:'Vyber si trasu',age:'Věk je jen doporučení. Vyber si situace, které tě zajímají.',ages:['13–17 let','18+'],
 desc:['Brigády, hry, bazary a první předplatné.','Nájem, úroky, výpadek příjmu a podvodné telefonáty.'],
 setPick:'Vyber si kolo',play:'Spustit kolo',shelf:'Který odznak získáš?',shelfP:'Každá správná odpověď je za bod. Chyba hru nekončí, hned zjistíš proč.',pts:'bodů',
 res:'Rozehraná hra',resP:(t,r,i)=>`${t}: ${r}, otázka ${i} z 15`,cont:'Pokračovat',again:'Začít znovu',del:'Smazat data',last:'Poslední výsledek',lastP:(t,r,s)=>`${t}: ${r}, ${s} z 15`,show:'Zobrazit výsledek',
 store:'Hra si v tomto prohlížeči pamatuje rozehrané kolo a to, které přijde příště. Nic se neodesílá.',nostore:'Prohlížeč ukládání nepovolil. Kolo dohraješ normálně, po zavření stránky se ale neuloží.',
 repT:'Máš rozehranou hru',repP:'Nová hra ji nahradí.',repY:'Začít novou hru',delT:'Smazat uložená data?',delP:'Zmizí rozehraná hra, poslední výsledek i přehled, které kolo je na řadě.',delY:'Smazat data',no:'Zpět',
 menu:'Menu hry',q:(i,n)=>`Otázka ${i} z ${n}`,train:'Trénink chyb',model:'Modelová zpráva',hint:'Kliknutím odpověď rovnou potvrdíš.',ok:'Správně!',bad:'Tentokrát ne.',right:'Správná odpověď:',yours:'Tvoje odpověď:',next:'Další otázka',fin:'Zobrazit výsledek',finT:'Dokončit trénink',
 streak:n=>`${n} správně v řadě`,half:{5:'První pětka je za tebou.',10:'Deset situací hotovo, zbývá posledních pět.'},score:(a,b)=>`${a} z ${b} správně`,good:'správně',wrong:'chybně',now:'právě hraješ',
 rec:'Účtenka',tags:'Porovnání nabídek',
 rTitle:'Tvůj odznak',rSet:(t,r)=>`${t}: ${r}`,rNote:'Výsledek platí pro těchto 15 situací.',areas:'Jak ti šly oblasti',strong:'Silná oblast',strongP:x=>`Tady máš všechno správně: ${x}.`,all:'Všech pět oblastí máš bez chyby.',
 start:'Začni tady',why:'Jak na to',tip:'Tip k oblasti',week:'Úkol na příštích 7 dní',bonus:'Bonusová výzva',bonusP:'Vyber jednu situaci ze hry a změň v ní částku nebo podmínku. Spočítej nový výsledek a dej otázku kamarádovi.',
 drill:n=>`Procvičit chyby (${n})`,nextSet:n=>`Další kolo: ${n}`,change:'Změnit trasu',wrap:n=>`Tohle bylo poslední kolo trasy. Příště začneš znovu od prvního: ${n}.`,
 dRes:(a,b)=>`Trénink dokončen: ${a} z ${b} správně`,dKeep:s=>`Původní skóre ${s} z 15 i odznak zůstávají.`,
 tips:'Tipy pro všech pět oblastí',rev:'Všechny odpovědi',revP:'Rozklikni situaci a uvidíš řešení.',
 sh:'Pochlub se ve Stories',shP:'Obrázek obsahuje jen odznak, body a adresu hry.',shGo:'Sdílet na Stories',shDl:'Stáhnout obrázek',shLink:'Sdílet odkaz na hru',shHint:'V nabídce telefonu vyber Instagram a potom Stories. Odkaz na hru přidáš nálepkou Odkaz.',shHintPc:'Stáhni si obrázek, pošli ho do telefonu a přidej do Stories. Odkaz na hru přidáš nálepkou Odkaz.',copied:'Odkaz je zkopírovaný.',copyMan:'Odkaz na hru:',shErr:'Obrázek se nepodařilo připravit. Odkaz na hru sdílet můžeš.',shAlt:(t,s)=>`Náhled obrázku pro Stories: ${t}, ${s} z 15`,
 im:{of:'správně',cta:'Máš na 15 z 15?',by:'Vzdělávací hra spolku Momentum Association'}},
en:{h:'Money Check',lead:'Can you spot an expensive instalment, a fake message or a discount that doesn’t pay off?',facts:['15 situations','No time limit','Calculator allowed'],
 pick:'Choose your track',age:'The age is only a recommendation. Pick the situations that interest you.',ages:['Ages 13–17','18+'],
 desc:['Part-time jobs, games, second-hand deals and first subscriptions.','Rent, interest, loss of income and scam calls.'],
 setPick:'Choose a round',play:'Start the round',shelf:'Which badge will you earn?',shelfP:'Every correct answer is worth a point. A mistake doesn’t end the game, you find out why straight away.',pts:'points',
 res:'Game in progress',resP:(t,r,i)=>`${t}: ${r}, question ${i} of 15`,cont:'Continue',again:'Start again',del:'Delete data',last:'Last result',lastP:(t,r,s)=>`${t}: ${r}, ${s} out of 15`,show:'Show result',
 store:'The game remembers your round in progress and which round comes next in this browser. Nothing is sent anywhere.',nostore:'Your browser didn’t allow saving. You can finish the round as usual, but it won’t be kept after you close the page.',
 repT:'You have a game in progress',repP:'A new game will replace it.',repY:'Start a new game',delT:'Delete saved data?',delP:'This removes the game in progress, the last result and the record of which round comes next.',delY:'Delete data',no:'Back',
 menu:'Game menu',q:(i,n)=>`Question ${i} of ${n}`,train:'Practising mistakes',model:'Fictional message',hint:'Clicking an answer confirms it straight away.',ok:'Correct!',bad:'Not this time.',right:'Correct answer:',yours:'Your answer:',next:'Next question',fin:'Show result',finT:'Finish practice',
 streak:n=>`${n} correct in a row`,half:{5:'The first five are behind you.',10:'Ten situations done, the last five to go.'},score:(a,b)=>`${a} of ${b} correct`,good:'correct',wrong:'incorrect',now:'current question',
 rec:'Receipt',tags:'Comparing offers',
 rTitle:'Your badge',rSet:(t,r)=>`${t}: ${r}`,rNote:'The result applies to these 15 situations.',areas:'How you did in each area',strong:'Strong area',strongP:x=>`You got everything right here: ${x}.`,all:'You have no mistakes in any of the five areas.',
 start:'Start here',why:'How to solve it',tip:'Tip for this area',week:'Your task for the next 7 days',bonus:'Bonus challenge',bonusP:'Pick one situation from the game and change an amount or a condition. Work out the new result and give the question to a friend.',
 drill:n=>`Practise mistakes (${n})`,nextSet:n=>`Next round: ${n}`,change:'Change track',wrap:n=>`That was the last round of this track. Next time you start again from the first one: ${n}.`,
 dRes:(a,b)=>`Practice finished: ${a} of ${b} correct`,dKeep:s=>`Your original score of ${s} out of 15 and your badge stay the same.`,
 tips:'Tips for all five areas',rev:'All answers',revP:'Open a situation to see the solution.',
 sh:'Show it off in Stories',shP:'The picture contains only your badge, points and the game’s address.',shGo:'Share to Stories',shDl:'Download picture',shLink:'Share a link to the game',shHint:'In your phone’s menu choose Instagram and then Stories. Add a link to the game with the Link sticker.',shHintPc:'Download the picture, send it to your phone and add it to Stories. Add a link to the game with the Link sticker.',copied:'The link has been copied.',copyMan:'Link to the game:',shErr:'The picture could not be prepared. You can still share the link to the game.',shAlt:(t,s)=>`Preview of the Stories picture: ${t}, ${s} out of 15`,
 im:{of:'correct',cta:'Can you get 15 out of 15?',by:'An educational game by Momentum Association'}}
};
const U=()=>UI[L()];

/* ---------- helpers ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* no-break spaces inside amounts and after one-letter Czech words */
const nb=s=>{s=esc(s).replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(\d) (?=(Kč|%|g\b|kg|km|l\b))/g,'$1\u00a0').replace(/CZK (?=\d)/g,'CZK\u00a0').replace(/(\d×) /g,'$1\u00a0').replace(/ ([+×÷=−]) (?=\d)/g,' $1\u00a0');
  if(L()==='cs')for(let i=0;i<2;i++)s=s.replace(/(^|[\s(„>\u00a0])([KkSsVvZzOoUuAaIi]) /g,'$1$2\u00a0');return s;};
const I={ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',bad:'<path d="M7 7l10 10M17 7L7 17"/>',next:'<path d="M5 12h14M13 6l6 6-6 6"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 7.500h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01"/>',list:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9.500h8M8 14.500h5"/>',
  share:'<path d="M12 15V4M8 7.500L12 3.500l4 4M5 13v5a2.500 2.500 0 0 0 2.500 2.500h9A2.500 2.500 0 0 0 19 18v-5"/>',down:'<path d="M12 4v11M8 11.500l4 4 4-4M5 20h14"/>',link:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>',fire:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3.500 2-4.500.3 1.500 1 2 1.500 2C10 8 10.500 5.500 12 3z"/>'};
const CAT=['<rect x="5" y="3.500" width="14" height="17" rx="2"/><path d="M8.500 8h7M8.500 12h7M8.500 16h4"/>','<path d="M4 12.500c0-3.600 3.600-6 8-6 1 0 2 .1 2.900.4L18 5v3.700c1 .8 1.700 1.800 2 3h1v4h-2c-.5.8-1.200 1.400-2 1.900V20h-3v-1.500h-4V20H7v-2.700c-1.900-1-3-2.700-3-4.800z"/><path d="M15.500 11h.01"/>','<path d="M4 8h13l-3-3M20 16H7l3 3"/>','<path d="M12 3l7.500 3v5.500c0 4.500-3 7.800-7.500 9.500-4.500-1.700-7.500-5-7.500-9.500V6z"/><path d="M9 12l2.200 2.200L15.300 10"/>','<path d="M4 4h7l9 9-7 7-9-9z"/><path d="M8.200 8.200h.01"/>'];
const ic=(p,c)=>`<svg class="mc-i${c?' '+c:''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${p}</svg>`;
const shuffle=()=>{const a=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const byId={};D.questions.forEach(q=>byId[q.id]=q);
const setOf=(t,r)=>D.questions.filter(q=>q.track===t&&q.round===r);
const setName=(t,r)=>D.sets[L()][t][r-1];
const isInt=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;

/* ---------- state ---------- */
let S={v:1,next:[1,1],game:null},storage=true;
let view='home',at=0,drill=null,pickSet=null,drawn=0,shot=null,toastT;
const goodOrd=o=>Array.isArray(o)&&o.length===4&&[0,1,2,3].every(n=>o.includes(n));
function load(){
  let v;try{v=JSON.parse(localStorage.getItem(KEY));}catch(e){return;}
  if(!v||v.v!==1)return;
  if(Array.isArray(v.next)&&v.next.length===2&&v.next.every(n=>isInt(n,1,3)))S.next=v.next;
  const g=v.game;
  if(g&&isInt(g.track,0,1)&&isInt(g.round,1,3)&&Array.isArray(g.ord)&&g.ord.length===15&&g.ord.every(goodOrd)&&Array.isArray(g.ans)&&g.ans.length<=15&&g.ans.every(n=>isInt(n,0,3)))
    S.game={track:g.track,round:g.round,ord:g.ord,ans:g.ans,counted:!!g.counted,party:!!g.party};
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));storage=true;}catch(e){storage=false;}}
function probe(){try{localStorage.setItem(KEY+'-test','1');localStorage.removeItem(KEY+'-test');}catch(e){storage=false;}}
const qs=()=>drill?drill.ids.map(i=>byId[i]):setOf(S.game.track,S.game.round);
const run=()=>drill||S.game;
const hits=(list,ans)=>ans.reduce((n,a,i)=>n+(a===list[i].key?1:0),0);
const total=()=>hits(setOf(S.game.track,S.game.round),S.game.ans);
const rankOf=s=>{let r=0;D.ranks.forEach((x,i)=>{if(s>=x.min)r=i;});return r;};

/* ---------- drawing ---------- */
function paint(html,focus){
  app.innerHTML=html;drawn=Date.now();
  document.body.classList.toggle('mc-playing',view==='ask');
  if(focus){const h=app.querySelector('[data-focus]');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}
    const y=app.getBoundingClientRect().top+scrollY-(document.getElementById('site-header')||{offsetHeight:0}).offsetHeight-12;
    if(view!=='home'||scrollY>y)scrollTo({top:Math.max(0,view==='home'?0:y),behavior:'instant'});}
}
const btn=(act,label,cls,icon,extra)=>`<button type="button" class="mc-btn ${cls||''}" data-act="${act}"${extra||''}>${icon&&icon!=='next'?ic(I[icon]):''}<span>${label}</span>${icon==='next'?ic(I.next):''}</button>`;

function home(){
  const u=U(),l=L(),g=S.game,open=g&&g.ans.length<15;
  const saved=g?`<section class="mc-saved" aria-label="${open?u.res:u.last}"><div><strong>${open?u.res:u.last}</strong><p>${nb(open?u.resP(D.tracks[l][g.track],setName(g.track,g.round),g.ans.length+1):u.lastP(D.tracks[l][g.track],setName(g.track,g.round),total()))}</p></div><div class="mc-row">${open?btn('resume',u.cont,'sun','next')+btn('restart',u.again,'ghost'):btn('result',u.show,'sun','next')}${btn('ask-delete',u.del,'ghost')}</div></section>`:'';
  const track=t=>{const n=pickSet[t];return `<article class="mc-track t${t}"><div class="mc-track-h"><span class="mc-age">${u.ages[t]}</span>${TR[t]}</div><h3>${nb(D.tracks[l][t])}</h3><p>${nb(u.desc[t])}</p>
    <p class="mc-setl" id="mc-sl${t}">${u.setPick}</p><div class="mc-sets" role="radiogroup" aria-labelledby="mc-sl${t}">${[1,2,3].map(r=>`<button type="button" role="radio" aria-checked="${r===n}" tabindex="${r===n?0:-1}" data-act="set" data-t="${t}" data-r="${r}"><i></i><span>${nb(setName(t,r))}</span></button>`).join('')}</div>
    <button type="button" class="mc-btn play" data-act="play" data-t="${t}"><span>${u.play}</span>${ic(I.next)}</button></article>`;};
  paint(`<div class="mc-home"><div class="mc-hero"><div><h1 data-focus>${u.h}</h1><p class="mc-lead">${nb(u.lead)}</p><ul class="mc-facts"><li>${ic(I.list)}${u.facts[0]}</li><li>${ic(I.clock)}${u.facts[1]}</li><li>${ic(I.calc)}${u.facts[2]}</li></ul></div><img class="mc-art" src="${ART}" alt="" width="520" height="430"></div>
    ${saved}<h2 class="mc-h">${u.pick}</h2><p class="mc-sub">${nb(u.age)}</p><div class="mc-tracks">${track(0)}${track(1)}</div>
    <div class="mc-shelf"><div><h2 class="mc-h">${nb(u.shelf)}</h2><p class="mc-sub">${nb(u.shelfP)}</p></div><ul>${D.ranks.map((r,i)=>`<li>${MONEY_CHECK_BADGE(i,96)}<b>${nb(r[l][0])}</b><small>${r.min===15?'15':r.min+'–'+(D.ranks[i+1].min-1)} ${u.pts}</small></li>`).join('')}</ul></div>
    <p class="mc-store">${nb(storage?u.store:u.nostore)}</p></div>${dialogs()}`,arguments[0]);
}
const TR=['<svg viewBox="0 0 96 72" aria-hidden="true"><path d="M20 30a14 14 0 0 1 28 0v30H20z" fill="#0b5aa8"/><path d="M27 17c0-9 14-9 14 0" fill="none" stroke="#082a5a" stroke-width="4"/><rect x="16" y="34" width="36" height="28" rx="7" fill="#2b86de"/><rect x="24" y="43" width="20" height="11" rx="3.500" fill="#eaf2fc"/><circle cx="72" cy="46" r="17" fill="#e09a00"/><circle cx="70" cy="44" r="17" fill="#fff3bf"/><path d="M63 44l5 5 9-10" fill="none" stroke="#082a5a" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>','<svg viewBox="0 0 96 72" aria-hidden="true"><path d="M8 34L34 12l26 22" fill="none" stroke="#082a5a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 34l19-16 19 16v28H15z" fill="#0b5aa8"/><rect x="28" y="42" width="12" height="20" rx="2" fill="#ffd23f"/><circle cx="70" cy="30" r="12" fill="none" stroke="#f0a800" stroke-width="7"/><path d="M70 42v22M70 52h8M70 62h10" stroke="#f0a800" stroke-width="7" stroke-linecap="round"/></svg>'];
function dialogs(){const u=U();return `<dialog class="mc-dlg" id="mc-rep"><h2>${u.repT}</h2><p>${u.repP}</p><div class="mc-row">${btn('resume',u.cont,'sun')}${btn('play-yes',u.repY,'line')}</div></dialog><dialog class="mc-dlg" id="mc-del"><h2>${u.delT}</h2><p>${nb(u.delP)}</p><div class="mc-row">${btn('delete',u.delY,'sun')}${btn('close',u.no,'line')}</div></dialog>`;}
const openDlg=id=>{const d=document.getElementById(id);if(d.showModal)d.showModal();else d.setAttribute('open','');};

/* the amounts and conditions of a question are shown once: either in the visual or in the sentence */
function visual(q){
  const v=q.view,u=U();if(!v)return '';const x=v[L()],ctx=x.ctx?`<p class="mc-ctx">${nb(x.ctx)}</p>`:'';
  if(v.t==='r')return `<div class="mc-vis">${ctx}<div class="mc-receipt"><span class="mc-rh">${u.rec}</span><dl>${x.rows.map(r=>`<div><dt>${nb(r[0])}</dt><dd>${nb(r[1])}</dd></div>`).join('')}</dl></div></div>`;
  if(v.t==='t')return `<div class="mc-vis">${ctx}<ul class="mc-tags" aria-label="${u.tags}">${x.tags.map((r,i)=>`<li class="p${i}"><span>${nb(r[0])}</span><strong>${nb(r[1])}</strong><em>${nb(r[2])}</em></li>`).join('')}</ul></div>`;
  const A={chat:'<path d="M4 5.500h16v10.500H10l-4 3.500V16H4z"/>',sms:'<path d="M4 5.500h16v10.500H10l-4 3.500V16H4z"/>',mail:'<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',bank:'<path d="M4 9.500l8-5 8 5zM6 10v7M10 10v7M14 10v7M18 10v7M4 19.500h16"/>',call:'<path d="M7 4l3 4-2 2.500c1 2.500 3 4.500 5.500 5.500L16 14l4 3c-.5 2-2 3-4 3C9.500 19 5 14.500 4 8c0-2 1-3.500 3-4z"/>'}[v.app];
  return `<div class="mc-vis">${ctx}<figure class="mc-msg ${v.app}"><figcaption>${u.model}</figcaption><div class="mc-from">${ic(A)}<b>${nb(x.msg[0])}</b></div><p>${nb(x.msg[1])}</p></figure></div>`;
}
function ask(focus){
  view='ask';const u=U(),l=L(),r=run(),list=qs(),q=list[at],t=q[l],ord=r.ord[at],n=list.length,v=visual(q);
  const seg=list.map((x,i)=>{const a=r.ans[i],c=a==null?(i===at?'now':''):a===x.key?'ok':'bad';return `<i class="${c}"></i>`;});
  const prog=drill?`<span>${seg.join('')}</span>`:[0,5,10].map(i=>`<span>${seg.slice(i,i+5).join('')}</span>`).join('');
  paint(`<div class="mc-game"><div class="mc-bar"><button type="button" class="mc-back" data-act="home">${ic(I.back)}<span>${u.menu}</span></button><span class="mc-count">${drill?u.train+' · ':''}${u.q(at+1,n)}</span></div><div class="mc-prog" aria-hidden="true">${prog}</div>
  <section class="mc-card${v?' has-vis':''}"><div class="mc-top"><div class="mc-chip">${ic(CAT[q.cat])}${nb(D.categories[l][q.cat])}</div><p class="mc-title">${nb(t.title)}</p></div>${v}<div class="mc-ask"><h2 data-focus>${nb(v?q.view[l].ask:t.q)}</h2><div class="mc-opts${t.options.every(o=>o.length<26)?' short':''}">${ord.map((o,i)=>`<button type="button" class="mc-opt" data-act="pick" data-o="${o}"><span class="k">${'ABCD'[i]}</span><span class="x">${nb(t.options[o])}</span><span class="mc-mk"></span></button>`).join('')}</div><p class="mc-hint">${u.hint}</p></div><div class="mc-fb" role="status" aria-live="polite"></div></section></div>`,focus);
  if(r.ans[at]!=null)feedback(false);
}
function feedback(live){
  const u=U(),l=L(),r=run(),list=qs(),q=list[at],a=r.ans[at],ok=a===q.key,t=q[l],last=at===list.length-1;
  app.querySelectorAll('.mc-opt').forEach(b=>{const o=+b.dataset.o;b.disabled=true;const m=b.querySelector('.mc-mk');
    if(o===q.key){b.classList.add('ok');m.innerHTML=ic(I.ok)+`<span class="sr">${u.right.replace(':','')}</span>`;}
    else if(o===a){b.classList.add('bad');m.innerHTML=ic(I.bad)+`<span class="sr">${u.yours.replace(':','')}</span>`;}else b.classList.add('off');});
  const s=app.querySelectorAll('.mc-prog i')[at];if(s)s.className=ok?'ok':'bad';
  app.querySelector('.mc-hint').hidden=true;
  let run_=0;for(let i=at;i>=0&&r.ans[i]===list[i].key;i--)run_++;
  const st=!drill&&[3,5,10].includes(run_)?`<span class="mc-streak">${ic(I.fire)}${u.streak(run_)}</span>`:'';
  const half=!drill&&u.half[at+1]?`<p class="mc-half">${nb(u.half[at+1])}</p>`:'';
  const f=app.querySelector('.mc-fb');
  f.innerHTML=`<div class="mc-note ${ok?'ok':'bad'}${live?' pop':''}"><div class="mc-note-h">${ic(ok?I.ok:I.bad)}<strong>${ok?u.ok:u.bad}</strong>${st}</div>${ok?'':`<p><b>${u.right}</b> ${nb(t.options[q.key])}</p>`}<p>${nb(t.why)}</p>${half}</div><div class="mc-next"><span>${u.score(hits(list,r.ans),r.ans.length)}</span>${btn('next',last?(drill?u.finT:u.fin):u.next,'blue','next')}</div>`;
  if(live){const b=f.querySelector('[data-act=next]');b.focus({preventScroll:true});f.scrollIntoView({block:'nearest',behavior:still()?'instant':'smooth'});}
}
function pick(o){
  const r=run();if(view!=='ask'||r.ans.length!==at||Date.now()-drawn<300)return;   /* locked: one answer per question */
  r.ans.push(o);
  if(!drill){if(r.ans.length===15&&!r.counted){r.counted=true;S.next[r.track]=r.round%3+1;}save();}
  feedback(true);
}
function next(){
  const r=run();if(view!=='ask'||r.ans.length!==at+1)return;
  if(at+1<qs().length){at++;ask(true);}
  else{if(drill)drill.done=true;results(true);}
}

function results(focus){
  view='result';const u=U(),l=L(),g=S.game,list=setOf(g.track,g.round),s=total(),rk=rankOf(s),R=D.ranks[rk][l],pct=Math.round(s/15*100);
  const by=[0,1,2,3,4].map(c=>list.reduce((n,q,i)=>n+(q.cat===c&&g.ans[i]===q.key?1:0),0));
  const weak=[3,0,2,1,4].reduce((b,c)=>by[c]<by[b]?c:b,3),miss=list.find((q,i)=>q.cat===weak&&g.ans[i]!==q.key),strong=by.map((n,i)=>n===3?i:-1).filter(i=>i>=0);
  const wrong=15-s,d=drill&&drill.done?drill:null;
  const drillBox=d?`<section class="mc-drill" role="status"><strong>${u.dRes(hits(d.ids.map(i=>byId[i]),d.ans),d.ids.length)}</strong><p>${nb(u.dKeep(s))}</p></section>`:'';
  const acts=(wrong?btn('drill',u.drill(wrong),'sun'):'')+btn('next-set',nb(u.nextSet(setName(g.track,S.next[g.track]))),wrong?'line':'sun','next')+btn('home',u.change,'line');
  const row=(q,i)=>{const a=g.ans[i],ok=a===q.key,t=q[l];return `<details class="${ok?'ok':'bad'}"><summary>${ic(ok?I.ok:I.bad)}<span>${i+1}. ${nb(t.title)}</span><small>${ok?u.good:u.wrong}</small></summary><div><p class="q">${nb(t.q)}</p><p><b>${u.yours}</b> ${nb(t.options[a])}</p>${ok?'':`<p><b>${u.right}</b> ${nb(t.options[q.key])}</p>`}<p>${nb(t.why)}</p></div></details>`;};
  paint(`<div class="mc-res">${drillBox}<section class="mc-win"><div class="mc-badge">${MONEY_CHECK_BADGE(rk,240)}</div><div><p class="mc-win-s">${nb(u.rSet(D.tracks[l][g.track],setName(g.track,g.round)))}</p><h2 data-focus><span class="sr">${u.rTitle}: </span>${nb(R[0])}</h2><p class="mc-nums"><b>${s}<i> / 15</i></b><b>${pct} %</b></p><p>${nb(R[1])}</p><p class="mc-win-n">${nb(u.rNote)}</p></div></section>
  <div class="mc-row mc-acts">${acts}</div>${g.round===3?`<p class="mc-wrap">${nb(u.wrap(setName(g.track,1)))}</p>`:''}
  <div class="mc-cols"><section class="mc-panel"><h3>${nb(u.areas)}</h3><ul class="mc-areas">${by.map((n,i)=>`<li><span>${ic(CAT[i])}${nb(D.categories[l][i])}</span><b>${n} / 3</b><em aria-hidden="true">${[0,1,2].map(k=>`<i class="${k<n?'on':''}"></i>`).join('')}</em></li>`).join('')}</ul>${strong.length?`<p class="mc-strong"><b>${u.strong}.</b> ${nb(strong.length===5?u.all:u.strongP(strong.map(i=>D.categories[l][i]).join(', ')))}</p>`:''}</section>
  <section class="mc-panel mc-start"><h3>${miss?`${u.start}: ${nb(D.categories[l][weak])}`:u.bonus}</h3>${miss?`<p class="q">${nb(miss[l].q)}</p><p><b>${u.why}.</b> ${nb(miss[l].why)}</p><p><b>${u.tip}.</b> ${nb(D.coaching[l][weak][by[weak]])}</p><div class="mc-week"><b>${nb(u.week)}</b><p>${nb(D.challenges[l][g.track][weak])}</p></div>`:`<p>${nb(u.bonusP)}</p>`}</section></div>
  <section class="mc-share"><div class="mc-shot" id="mc-shot"></div><div><h3>${nb(u.sh)}</h3><p>${nb(u.shP)}</p><div class="mc-row" id="mc-sbtn">${btn('dl',u.shDl,'sun','down',' disabled')}${btn('link',u.shLink,'ghost','link')}</div><p class="mc-shint" id="mc-shint">${nb(u.shHintPc)}</p><p class="mc-toast" id="mc-toast" role="status"></p></div></section>
  <section class="mc-panel mc-rev"><h3>${u.rev}</h3><p class="mc-sub">${nb(u.revP)}</p>${list.map(row).join('')}</section>
  <details class="mc-panel mc-tips"><summary>${nb(u.tips)}</summary><dl>${by.map((n,i)=>`<div><dt>${nb(D.categories[l][i])}</dt><dd>${nb(D.coaching[l][i][n])}</dd></div>`).join('')}</dl></details></div>`,focus);
  prepareShot(s,pct,rk);
  if(s===15&&!g.party){g.party=true;save();confetti();}
}

/* ---------- picture for Stories ---------- */
const img=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});
async function story(s,pct,rk){
  const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),u=U(),F='system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
  const [badge,logo]=await Promise.all([img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(MONEY_CHECK_BADGE(rk,600))),img(LOGO)]);
  const g=x.createLinearGradient(0,0,1080,1920);g.addColorStop(0,'#061f47');g.addColorStop(.55,'#0a4688');g.addColorStop(1,'#0b5aa8');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  const glow=x.createRadialGradient(540,800,60,540,800,640);glow.addColorStop(0,'rgba(90,175,255,.55)');glow.addColorStop(1,'rgba(90,175,255,0)');x.fillStyle=glow;x.fillRect(0,0,1080,1920);
  /* rays behind the badge */
  x.save();x.translate(540,790);x.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<16;i++){x.rotate(Math.PI/8);x.beginPath();x.moveTo(0,0);x.lineTo(-70,-900);x.lineTo(70,-900);x.fill();}x.restore();
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<46;i++){const a=(i%2?Math.PI:0)+(rnd()-.55)*1.7*(i%2?-1:1),r=340+rnd()*180;x.save();x.translate(540+r*Math.cos(a),800+r*.8*Math.sin(a));x.rotate(rnd()*6);x.fillStyle=['#ffd23f','#8fc4ff','#ffffff'][i%3];x.globalAlpha=.85;x.fillRect(-9,-5,18,10);x.restore();}
  const text=(t,y,size,w,col,max)=>{let z=size;do{x.font=`${w} ${z}px ${F}`;z-=2;}while(x.measureText(t).width>(max||940)&&z>20);x.fillStyle=col;x.textAlign='center';x.fillText(t,540,y);};
  x.fillStyle='#fff';x.beginPath();x.arc(540,300,92,0,7);x.fill();const lw=152,lh=lw*logo.height/logo.width;x.drawImage(logo,540-lw/2,300-lh/2,lw,lh);
  text('Money Check',468,64,'800','#fff');
  x.drawImage(badge,540-280,510,560,560*260/240);
  text(D.ranks[rk][L()][0],1235,104,'800','#fff');
  x.textBaseline='alphabetic';
  const big=`${s} / 15`;text(big,1405,150,'800','#ffd23f');
  text(`${pct} % ${u.im.of}`.replace(/ %/,L()==='en'?'%':'\u00a0%'),1480,50,'600','#dbe8fa');
  x.fillStyle='#ffd23f';const w=900;x.beginPath();if(x.roundRect)x.roundRect(540-w/2,1540,w,150,75);else x.rect(540-w/2,1540,w,150);x.fill();
  text(u.im.cta,1602,48,'800','#0f2147',820);text(GAME_URL.replace(/^https:\/\/|\/$/g,''),1656,36,'600','#0f2147',820);
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(),'image/png'));
}
async function prepareShot(s,pct,rk){
  const lang=L(),tag={};shot=tag;let blob;
  try{blob=await story(s,pct,rk);}catch(e){console.error(e);if(shot===tag&&view==='result'){toast(U().shErr);const b=document.getElementById('mc-shot');if(b)b.hidden=true;}return;}
  if(shot!==tag||view!=='result'||lang!==L())return;
  const u=U(),name=`money-check-${s}-15.png`;tag.blob=blob;tag.name=name;tag.url=URL.createObjectURL(blob);
  try{const f=new File([blob],name,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))tag.file=f;}catch(e){}
  document.getElementById('mc-shot').innerHTML=`<img src="${tag.url}" alt="${esc(u.shAlt(D.ranks[rk][lang][0],s))}" width="1080" height="1920">`;
  const touch=matchMedia('(pointer:coarse)').matches;
  document.getElementById('mc-sbtn').innerHTML=(tag.file&&touch?btn('stories',u.shGo,'sun','share')+btn('dl',u.shDl,'ghost','down'):btn('dl',u.shDl,'sun','down'))+btn('link',u.shLink,'ghost','link');
  document.getElementById('mc-shint').innerHTML=nb(tag.file&&touch?u.shHint:u.shHintPc);
}
function toast(t){const e=document.getElementById('mc-toast');if(!e)return;e.textContent=t;clearTimeout(toastT);toastT=setTimeout(()=>{if(e.isConnected)e.textContent='';},9000);}
async function shareStories(){if(!shot||!shot.file)return;try{await navigator.share({files:[shot.file]});}catch(e){if(e.name!=='AbortError')download();}}
function download(){if(!shot||!shot.url)return;const a=document.createElement('a');a.href=shot.url;a.download=shot.name;document.body.append(a);a.click();a.remove();}
async function shareLink(){
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'Money Check',url:GAME_URL});return;}catch(e){if(e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(GAME_URL);toast(U().copied);}catch(e){toast(U().copyMan+' '+GAME_URL);}
}

/* ---------- confetti: 2.5 s, once per perfect round ---------- */
function confetti(){
  if(still())return;
  const c=document.createElement('canvas');c.className='mc-confetti';c.setAttribute('aria-hidden','true');document.body.append(c);
  const x=c.getContext('2d'),k=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*k;c.height=H*k;x.scale(k,k);
  const col=['#ffd23f','#ffb400','#0b5aa8','#4aa3ff','#fff0a6'],P=Array.from({length:Math.min(220,90+W/8|0)},(_,i)=>({x:Math.random()*W,y:-20-Math.random()*H*.55,v:H*(.62+Math.random()*.5),d:(Math.random()-.5)*120,r:Math.random()*6,s:(Math.random()-.5)*12,w:7+Math.random()*7,h:10+Math.random()*8,c:col[i%5]}));
  const t0=performance.now();let p=t0;
  (function f(t){const e=(t-t0)/1000,dt=Math.min(.05,Math.max(0,(t-p)/1000));p=t;if(e>=2.5){c.remove();return;}
    x.clearRect(0,0,W,H);x.globalAlpha=e>2?(2.5-e)*2:1;
    P.forEach(q=>{q.y+=q.v*dt;q.x+=q.d*dt;q.r+=q.s*dt;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.scale(1,Math.cos(q.r*1.7));x.fillStyle=q.c;x.fillRect(-q.w/2,-q.h/2,q.w,q.h);x.restore();});
    requestAnimationFrame(f);})(t0);
}

/* ---------- actions ---------- */
function start(t,r){drill=null;at=0;S.game={track:t,round:r,ord:Array.from({length:15},shuffle),ans:[],counted:false,party:false};save();ask(true);}
function goHome(){drill=null;view='home';pickSet=S.next.slice();home(true);}
let wanted=null;
const ACT={
  home:goHome,
  set(b){const t=+b.dataset.t,r=+b.dataset.r;pickSet[t]=r;app.querySelectorAll(`.t${t} [role=radio]`).forEach(x=>{const on=+x.dataset.r===r;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1;});},
  play(b){wanted=[+b.dataset.t,pickSet[+b.dataset.t]];if(S.game&&S.game.ans.length&&S.game.ans.length<15)openDlg('mc-rep');else start(...wanted);},
  'play-yes'(){start(...wanted);},
  resume(){drill=null;at=S.game.ans.length;ask(true);},
  restart(){start(S.game.track,S.game.round);},
  result(){drill=null;results(true);},
  'ask-delete'(){openDlg('mc-del');},
  delete(){S={v:1,next:[1,1],game:null};try{localStorage.removeItem(KEY);}catch(e){}goHome();},
  close(b){const d=b.closest('dialog');if(d.close)d.close();else d.removeAttribute('open');},
  pick(b){pick(+b.dataset.o);},next,
  drill(){const g=S.game,ids=setOf(g.track,g.round).filter((q,i)=>g.ans[i]!==q.key).map(q=>q.id);drill={ids,ord:ids.map(shuffle),ans:[],done:false};at=0;ask(true);},
  'next-set'(){start(S.game.track,S.next[S.game.track]);},
  stories:shareStories,dl:download,link:shareLink
};
app.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled&&ACT[b.dataset.act])ACT[b.dataset.act](b);});
app.addEventListener('keydown',e=>{const b=e.target.closest('[role=radio]');if(!b)return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();
  const r=(+b.dataset.r-1+d+3)%3+1,n=app.querySelector(`[role=radio][data-t="${b.dataset.t}"][data-r="${r}"]`);ACT.set(n);n.focus();});
/* language switch: same screen, same answers, same order of options */
new MutationObserver(()=>{const y=scrollY,open=[...app.querySelectorAll('details')].map(d=>d.open);
  if(view==='home')home();else if(view==='ask')ask();else results();
  app.querySelectorAll('details').forEach((d,i)=>d.open=!!open[i]);scrollTo({top:y,behavior:'instant'});}).observe(root,{attributes:true,attributeFilter:['lang']});

/* sources and links into the folded sections under the game */
const src=document.getElementById('mc-sources');
if(src)src.innerHTML=D.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><span class="cs">${esc(s.cs)}</span><span class="en">${esc(s.en)}</span></a></li>`).join('');
const hash=()=>{const d=location.hash&&document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView({behavior:'instant'});}};
addEventListener('hashchange',hash);
probe();load();pickSet=S.next.slice();home();hash();
})();
