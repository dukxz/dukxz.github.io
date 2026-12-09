# James Moon: personal website

## What's in this folder

- `index.html`: the page itself. Double-click it to open it in a browser.
- `content.js`: all of the site's words. **This is the only file you need to edit.**
- `James_Moon_Resume.pdf`: the résumé the "résumé ↗" link opens.

## Editing the text

1. Open `content.js` in a plain-text editor: TextEdit on a Mac (Format > Make Plain Text), Notepad on Windows, or VS Code.
2. Change the words inside the quotation marks.
3. Save, then refresh `index.html` in your browser to see the change.

The comments at the top of `content.js` explain how to add a venture, post or award, and what to do if the page goes blank.

## Updating the résumé

Replace `James_Moon_Resume.pdf` with the new PDF, using the same file name. If the name changes, update `resume:` in `content.js` to match.

## Putting it online

Upload all three files together, in the same folder, to any static host (GitHub Pages, Netlify or Vercel). Keep the folder together: the page can't find its text without `content.js` beside it.
