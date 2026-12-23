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

## Links and translation on GitHub Pages

The claude.ai page translates with Claude and cannot open links. For GitHub Pages, set up `server/worker.js`:

1. Get a Gemini API key at https://aistudio.google.com/apikey
2. In Cloudflare, go to Workers & Pages, create a Worker, deploy it, choose Edit code, paste `server/worker.js` and deploy.
3. In the Worker's Settings, under Variables and Secrets, add secrets `GEMINI_API_KEY` and `APP_CODE` (any long password), and the variable `ALLOW_ORIGIN` = `https://sumaiya13-nishi.github.io`
4. Put the Worker address in `js/config.js`.
5. In this repository: Settings > Pages > Deploy from a branch > main.

Type the same `APP_CODE` on the website. Never put the API key in this repository. Gemini's free tier has limits, and Google may use the text to improve its products.
