// Library list and reading screen.
async function home(){book=null;$('reader').hidden=true;$('home').hidden=false;const list=$('list');const books=await store('books','getAll');list.replaceChildren();
 for(const b of books){const row=document.createElement('div');row.className='book';
  const o=document.createElement('button');o.className='open';o.textContent=`${b.title} · page ${get('pos-'+b.id,0)+1}/${b.pages.length}`;o.onclick=()=>open_(b.id);
  const x=document.createElement('button');x.textContent='Delete';x.onclick=async()=>{if(x.textContent==='Delete'){x.textContent='Sure?';return}await store('books','delete',b.id);home()};
  row.append(o,x);list.append(row)}}

let book=null,page=0,sample;const busy=new Set();
const ready=(window.claude?.use?window.claude.use('sample'):Promise.resolve(null)).then(s=>sample=s).catch(()=>sample=null);
async function open_(id){book=await store('books','get',id);page=Math.min(get('pos-'+id,0),book.pages.length-1);$('home').hidden=true;$('reader').hidden=false;$('name').textContent=book.title;show()}
const key=()=>book.id+':'+page;
let auto=false;
async function show(){const k=key(),paras=book.pages[page];put('pos-'+book.id,page);
 $('count').textContent=`${page+1} / ${book.pages.length}`;$('prev').disabled=!page;$('next').disabled=page>=book.pages.length-1;
 $('status').textContent='';$('go').hidden=true;draw(paras,null);
 const help=await store('help','get',k);if(!book||k!==key())return;
 if(help){draw(paras,help);return}
 if(auto)translate();else $('go').hidden=false}
function draw(paras,help){const words=new Map();
 for(const w of help?.words||[]){const e=String(w.en||'').toLowerCase();if(e&&!known.has(e))words.set(e,String(w.bn||''))}
 const keys=[...words.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 const re=keys.length&&$('tWords').ariaPressed==='true'?new RegExp(`(?<![A-Za-z])(${keys.join('|')})(?![A-Za-z])`,'gi'):null;
 $('text').replaceChildren(...paras.flatMap((t,i)=>{const p=document.createElement('p');
  if(!re)p.textContent=t;else t.split(re).forEach((s,j)=>{if(j%2===0){p.append(s);return}const r=document.createElement('ruby'),rt=document.createElement('rt'),e=s.toLowerCase();
   rt.lang='bn';rt.textContent=words.get(e);r.append(s,rt);r.onclick=()=>{known.add(e);put('known',[...known]);draw(paras,help)};p.append(r)});
  const bn=help?.translations?.[i];if(bn&&$('tFull').ariaPressed==='true'){const d=document.createElement('div');d.className='bn';d.lang='bn';d.textContent=bn;return [p,d]}
  return [p]}))}
