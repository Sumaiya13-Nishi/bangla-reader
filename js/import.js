// Opening books: EPUB, PDF, TXT, pasted text, sample story.
function paginate(raw){const pages=[];let cur=[],len=0;
 for(let p of raw.split(/\n\s*\n/)){p=p.replace(/\s+/g,' ').trim();if(!p)continue;
  const parts=[];let b='';
  for(const s of p.match(/[^.!?]+[.!?]*["'”’)]*\s*|.+/g)){
   for(const c of s.match(/.{1,700}(\s|$)|.{1,700}/g)){if(b&&b.length+c.length>700){parts.push(b.trim());b=''}b+=c}}
  if(b.trim())parts.push(b.trim());
  for(const x of parts){if(cur.length&&len+x.length>1100){pages.push(cur);cur=[];len=0}cur.push(x);len+=x.length}}
 if(cur.length)pages.push(cur);return pages}

async function readEpub(f){const z=await JSZip.loadAsync(f),xml=async p=>new DOMParser().parseFromString(await z.file(p).async('string'),'application/xml');
 const opfPath=(await xml('META-INF/container.xml')).querySelector('rootfile').getAttribute('full-path'),opf=await xml(opfPath),base=opfPath.replace(/[^/]*$/,'');
 const items={};for(const i of opf.getElementsByTagNameNS('*','item'))items[i.getAttribute('id')]=i.getAttribute('href');
 let out='';for(const r of opf.getElementsByTagNameNS('*','itemref')){const path=new URL(items[r.getAttribute('idref')],'http://x/'+base).pathname.slice(1);
  const file=z.file(decodeURIComponent(path));if(!file)continue;
  const d=new DOMParser().parseFromString(await file.async('string'),'text/html');
  d.querySelectorAll('script,style').forEach(e=>e.remove());
  d.querySelectorAll('p,h1,h2,h3,h4,li,div,br,blockquote').forEach(e=>e.after('\n\n'));
  out+=d.body.textContent+'\n\n'}
 return out}
async function readPdf(f){const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise;let out='';
 for(let n=1;n<=pdf.numPages;n++){$('msg').textContent=`Reading PDF page ${n} of ${pdf.numPages}…`;
  const items=(await (await pdf.getPage(n)).getTextContent()).items;let y=null,h=0;
  for(const i of items){const ny=i.transform[5];if(y!==null&&Math.abs(y-ny)>2){const gap=Math.abs(y-ny);out+=h&&gap>h*1.8?'\n\n':' '}out+=i.str;y=ny;h=i.height||h}
  out+=' '}
 return out.replace(/(\w)- (\w)/g,'$1$2')}

async function addBook(title,raw){const pages=paginate(raw);
 if(!pages.length){$('msg').textContent='No readable text found. Scanned or copy-protected books will not work.';return}
 const id='b'+Date.now();try{await store('books','put',{id,title,pages},id)}catch{$('msg').textContent='Could not save: this browser is out of space.';return}
 $('msg').textContent='';open_(id)}
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('msg').textContent='Opening…';
 try{const n=f.name.toLowerCase();await addBook(f.name.replace(/\.\w+$/,''),n.endsWith('.epub')?await readEpub(f):n.endsWith('.pdf')?await readPdf(f):await f.text())}
 catch{$('msg').textContent='Could not open this file. It may be damaged or copy-protected.'}e.target.value=''};
$('add').onclick=async()=>{const t=$('paste').value.trim();if(!t){$('msg').textContent='Paste some text first.';return}
 await addBook($('title').value.trim()||t.slice(0,30)+'…',t);$('paste').value=$('title').value=''};
$('demo').onclick=()=>addBook('Sample: The Last Bus',`Rafi was reluctant to leave the library, but the guard kept glancing at the clock. Outside, the rain was relentless.\n\nHe sprinted to the stop just in time to watch the last bus pull away. "Oh, great," he muttered. "Just what I needed."\n\nA rickshaw puller, drenched and grinning, slowed beside him. "Missed it, didn't you?" Rafi hesitated, then burst out laughing and climbed in.`);

