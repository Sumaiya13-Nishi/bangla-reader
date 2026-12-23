// "Paste a link" option and calls to your server.
async function server(body) {
  const res = await fetch(SERVER, { method: 'POST', headers: { 'content-type': 'application/json', 'x-app-code': get('code', '') }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Server error');
  return res;
}
if (SERVER) {
  $('linkbox').hidden = false;
  $('code').value = get('code', '');
  $('code').onchange = () => put('code', $('code').value.trim());
  $('openLink').onclick = async () => {
    const link = $('link').value.trim();
    if (!link) return;
    put('code', $('code').value.trim());
    $('msg').textContent = 'Opening link…';
    $('openLink').disabled = true;
    try {
      const res = await server({ action: 'open', url: link });
      const type = res.headers.get('content-type') || '';
      const path = new URL(link).pathname.toLowerCase();
      const name = decodeURIComponent(path.split('/').filter(Boolean).pop() || 'Book');
      if (type.includes('epub') || path.endsWith('.epub')) await addBook(name, await readEpub(await res.blob()));
      else if (type.includes('pdf') || path.endsWith('.pdf')) await addBook(name, await readPdf(await res.blob()));
      else if (type.includes('html')) {
        const d = new DOMParser().parseFromString(await res.text(), 'text/html');
        d.querySelectorAll('script,style,nav,header,footer,aside,form,noscript').forEach(e => e.remove());
        d.querySelectorAll('p,h1,h2,h3,h4,li,div,br,blockquote').forEach(e => e.after('\n\n'));
        await addBook(d.title || name, (d.querySelector('article,main') || d.body).textContent);
      } else await addBook(name, await res.text());
      $('link').value = '';
    } catch (e) {
      $('msg').textContent = `Could not open the link. ${e.message}`;
    }
    $('openLink').disabled = false;
  };
}
