/* Grafické odznaky Money Check (0 až 5 podle pořadí v ranks). Vrací SVG jako text, používá ho hra i obrázek pro Stories. */
const MONEY_CHECK_BADGE=(function(){
  let uid=0;
  const poly=(n,r,r2,rot)=>{let d='';const m=r2?n*2:n;for(let i=0;i<m;i++){const a=(i/m)*Math.PI*2+(rot||0)-Math.PI/2,q=r2&&i%2?r2:r;d+=(i?'L':'M')+(120+q*Math.cos(a)).toFixed(1)+' '+(112+q*Math.sin(a)).toFixed(1);}return d+'z';};
  const shield='M120 14c26 17 54 24 84 25 6 66-14 128-84 168C50 167 30 105 36 39c30-1 58-8 84-25z';
  const circle='M120 16a96 96 0 1 0 0 192 96 96 0 1 0 0-192z';
  const frame=[circle,poly(6,100,0,0),shield,poly(8,100,0,Math.PI/8),poly(12,102,88,0),poly(18,106,90,0)];
  /* [outer 1, outer 2, inner 1, inner 2] */
  const tone=[['#bcd9f7','#6fa9e6','#12498f','#0b2f66'],['#7fc0ff','#2b86de','#0f4f9c','#082a5a'],['#4aa3ff','#0b5aa8','#0d3f80','#071f45'],['#ffe07a','#f2b41b','#0b5aa8','#082a5a'],['#ffe680','#f0a800','#0f3f80','#061d42'],['#fff0a6','#ffbf00','#0b5aa8','#061d42']];
  const art=[
    /* compass */
    '<circle cx="120" cy="112" r="52" fill="#eaf2fc"/><circle cx="120" cy="112" r="52" fill="none" stroke="#ffd23f" stroke-width="7"/><g stroke="#7d97bd" stroke-width="5" stroke-linecap="round"><path d="M120 72v7M120 145v7M80 112h7M153 112h7"/></g><g transform="rotate(38 120 112)"><path d="M120 74l13 38h-26z" fill="#ff7a45"/><path d="M120 150l13-38h-26z" fill="#0b5aa8"/></g><circle cx="120" cy="112" r="6" fill="#fff"/>',
    /* magnifier over a coin */
    '<path d="M148 142l28 28" stroke="#eaf2fc" stroke-width="17" stroke-linecap="round"/><circle cx="112" cy="104" r="50" fill="#eaf2fc"/><circle cx="112" cy="104" r="38" fill="#ffd23f"/><circle cx="112" cy="104" r="28" fill="none" stroke="#e8a913" stroke-width="4"/><path d="M98 105l10 10 19-22" fill="none" stroke="#0f2147" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
    /* split chart */
    '<path d="M114 60a52 52 0 1 0 52 52h-52z" fill="#eaf2fc"/><path d="M114 112L77 149a52 52 0 0 1-15-37z" fill="#4aa3ff"/><path d="M114 112l37 37a52 52 0 0 1-74 0z" fill="#9cc8f7"/><path d="M126 48a52 52 0 0 1 52 52h-52z" fill="#ffd23f"/>',
    /* rook */
    '<path d="M80 60h18v13h13V60h18v13h13V60h18v34l-13 11v36H93v-36L80 94z" fill="#eaf2fc"/><path d="M93 105h54v9H93z" fill="#9cc8f7"/><path d="M84 141h72l8 19H76z" fill="#ffd23f"/><path d="M120 119c6 0 9 4 9 9v13h-18v-13c0-5 3-9 9-9z" fill="#0b5aa8"/>',
    /* trophy */
    '<path d="M86 72H64c0 26 10 38 28 40M154 72h22c0 26-10 38-28 40" fill="none" stroke="#f0a800" stroke-width="9" stroke-linecap="round"/><path d="M84 60h72c2 40-8 66-36 72-28-6-38-32-36-72z" fill="#ffd23f"/><path d="M112 130h16v18h-16z" fill="#f0a800"/><path d="M94 146h52l5 18H89z" fill="#eaf2fc"/><path d="M120 72l6.5 13.2 14.5 2.1-10.500 10.200 2.500 14.500-13-6.800-13 6.800 2.500-14.500L99 87.300l14.500-2.100z" fill="#0b5aa8"/>',
    /* crown */
    '<path d="M76 88l22 20 22-36 22 36 22-20-9 50H85z" fill="#ffd23f"/><path d="M85 144h70v13H85z" fill="#f0a800"/><g fill="#fff"><circle cx="76" cy="83" r="7"/><circle cx="120" cy="66" r="8"/><circle cx="164" cy="83" r="7"/></g><path d="M120 112l8 12-8 12-8-12z" fill="#0b5aa8"/><circle cx="98" cy="127" r="4" fill="#fff"/><circle cx="142" cy="127" r="4" fill="#fff"/>'
  ];
  const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1);}return d+'z';};
  return function(n,size){
    const u='mcb'+(++uid),t=tone[n],s=n;let stars='';
    for(let i=0;i<s;i++)stars+=`<path d="${star(120+(i-(s-1)/2)*30,235,13)}" fill="#ffd23f" stroke="#0b3f7c" stroke-width="3" stroke-linejoin="round"/>`;
    const ribbon=n>2?`<path d="M62 176l-24 62 26-7 15 23 24-60zM178 176l24 62-26-7-15 23-24-60z" fill="${n===5?'#4aa3ff':'#2b86de'}"/>`:'';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260" width="${size||240}" height="${Math.round((size||240)*260/240)}" aria-hidden="true" focusable="false"><defs><linearGradient id="${u}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[2]}"/><stop offset="1" stop-color="${t[3]}"/></linearGradient></defs>${ribbon}<path d="${frame[n]}" fill="url(#${u}a)" stroke="url(#${u}a)" stroke-width="12" stroke-linejoin="round"/><g transform="translate(120 112) scale(.84) translate(-120 -112)"><path d="${n>3?circle:frame[n]}" fill="url(#${u}b)" stroke="url(#${u}b)" stroke-width="8" stroke-linejoin="round"/></g>${art[n]}${stars}</svg>`;
  };
})();
