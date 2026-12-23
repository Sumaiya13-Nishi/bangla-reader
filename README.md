# Bangla Reader

| File | What to change there |
|---|---|
| index.html | Screens and buttons |
| style.css | Colors, fonts, layout |
| js/storage.js | What gets saved |
| js/import.js | Book formats |
| js/reader.js | Library and reading screen |
| js/translate.js | Translation prompt and source |
| js/app.js | Button actions and startup |

Adding a feature: add the button in index.html, write its code in a new file in js/, and load that file before js/app.js.

Keep the saved names (database `bnreader`, keys `known`, `pos-<book id>`), or saved books and progress will be lost.

Translation uses Claude and works only on the claude.ai page. Hosting elsewhere needs your own translation API, called from a server.
