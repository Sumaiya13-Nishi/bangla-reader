// Buttons and startup. Loaded last.
$('go').onclick=()=>{auto=true;translate()};
for(const id of ['tWords','tFull'])$(id).onclick=async()=>{const b=$(id);b.ariaPressed=String(b.ariaPressed!=='true');const k=key(),h=await store('help','get',k);if(book&&k===key())draw(book.pages[page],h)};
$('prev').onclick=()=>{page--;show();scrollTo(0,0)};$('next').onclick=()=>{page++;show();scrollTo(0,0)};
$('back').onclick=home;
window.claude?.hot?.snapshot(()=>({t:$('title').value,p:$('paste').value,id:book?.id}));
const start=async d=>{$('title').value=d?.t||'';$('paste').value=d?.p||'';await home();if(d?.id&&await store('books','get',d.id))open_(d.id)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
