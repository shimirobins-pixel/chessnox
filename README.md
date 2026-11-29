# Chessnox website

The website for Chessnox, chess training software for Windows and Mac.

## Editing the site with ChatGPT

1. Go to chatgpt.com/codex and connect your GitHub account (first time only).
2. Pick this repository.
3. Type what you want changed in plain English, for example:
   - "Replace the three feature placeholders with: puzzle trainer, opening explorer, game review."
   - "Set the price to £19 and the shop link to https://..."
   - "Add this screenshot to the See it in action section."
4. Check the changes, then click **Create PR** (pull request).
5. On GitHub, open the pull request. Vercel posts a **preview link** so you can see the change before it goes live.
6. If it looks right, click **Merge**. The live site updates in about a minute.

If something goes wrong, the old version can always be restored from Vercel (Deployments, then "Promote to Production" on an earlier one).

## Quick changes

- Price, shop link, contact email: `config.js`
- Words on the page: `index.html` (placeholders are in [square brackets])
- Colours: top of `styles.css`
