# Instructions for AI coding assistants (ChatGPT Codex and others)

This is the website for Chessnox, chess training software for Windows and Mac.
It is hosted on Vercel at www.chessnox.com. Every change merged into the `main` branch goes live automatically.
The owner is a young developer learning as he goes: explain what you changed in plain, friendly language.

## How the site is built

- Plain HTML, CSS and JavaScript. No framework, no build step, no npm packages. Keep it that way.
- `index.html`: all page content and text.
- `styles.css`: all styling. Colours and fonts are variables at the top.
- `config.js`: shop link, price, price note and contact email. Change these here, not in index.html.
- `script.js`: reads config.js and draws the chessboard in the hero. Rarely needs changing.
- `images/`: put screenshots and other images here (create the folder if it doesn't exist).
- The favicon is an inline SVG in the `<head>` of index.html.

## Rules

- Write in British English (colour, organise, licence).
- Text in square brackets, like `[Feature one]`, is placeholder text waiting to be written. Replace it when asked.
- Keep the site working on phones. Check the `@media (max-width: 860px)` rules in styles.css when changing layout.
- Do not add tracking scripts, external fonts or new libraries unless asked.
- Do not delete sections unless asked.
- Keep pages fast: images should be under 500 KB each (use .webp or compressed .png/.jpg).
- If adding a new page (for example `privacy.html`), copy the top bar and footer from index.html so it matches.

## Checking your work

There is no build. Open `index.html` in a browser to check it.
