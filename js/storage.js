// Saving: known words, books, translations, reading position.
const $=id=>document.getElementById(id);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const known=new Set(get('known',[]));
let mem={books:new Map(),help:new Map()},dbp=new Promise(res=>{try{const r=indexedDB.open('bnreader',1);
 r.onupgradeneeded=()=>{r.result.createObjectStore('books');r.result.createObjectStore('help')};
 r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch{res(null)}});
async function store(s,op,...a){const db=await dbp;
 if(!db){const m=mem[s];if(op==='put')m.set(a[1],a[0]);else if(op==='delete')m.delete(a[0]);else if(op==='get')return m.get(a[0]);else return [...m.values()];return}
 return new Promise((res,rej)=>{const t=db.transaction(s,op[0]==='g'?'readonly':'readwrite'),q=t.objectStore(s)[op](...a);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>rej(t.error)})}

