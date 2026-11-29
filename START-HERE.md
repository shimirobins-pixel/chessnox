# Simmi: start here

This folder is the whole Chessnox website. To see it on your PC, double-click `index.html` and it opens in your browser.

## What's already done

- The site is live at **chessnox.vercel.app**, in a project called **chessnox** in Dad's Vercel account.
- **www.chessnox.com** is connected to it, and chessnox.com forwards to www. The domain stays registered at Namecheap, but its name servers now point to Vercel (ns1.vercel-dns.com and ns2.vercel-dns.com). That means any domain settings, including email records later, are changed in Vercel, not Namecheap.
- The page has all its sections built: top bar, intro with a chessboard, features, screenshot, how it works, pricing, questions and footer.
- Anything in [square brackets] on the page is placeholder text waiting for your words.

## Your to-do list

1. Put the site on your GitHub (section 1 below).
2. Link GitHub to the Vercel project with Dad (section 2).
3. Connect ChatGPT and start editing (section 3).
4. Write the real words for every [square bracket] placeholder.
5. Add a real screenshot of Chessnox (save it in a new `images` folder and ask ChatGPT to put it in the "See it in action" section).
6. Set up the shop and add the link and price (section 4).
7. Set up the contact email and put it on the site (section 5).

## 1. Put the site on your GitHub (about 5 minutes)

1. Sign in at github.com.
2. Click the **+** at the top right, then **New repository**.
3. Name it `chessnox`. Choose **Public**. Leave everything else unticked. Click **Create repository**.
   It needs to be Public so your changes publish without you needing a paid seat on Dad's Vercel account. Only ever put the website in this repository, never your Chessnox software code.
4. On the next page, click the link **uploading an existing file**.
5. Open the unzipped chessnox folder, select everything inside it and drag it onto the GitHub page.
6. Click **Commit changes**.

## 2. Link GitHub to Dad's Vercel project (do this together)

Dad needs to sign in to vercel.com on your PC for this step. Vercel may ask him for a code from his authenticator app.

1. On vercel.com, open the **chessnox** project.
2. Go to **Settings**, then **Git**.
3. Click **Connect Git Repository**, choose **GitHub**, and sign in with your GitHub account. Allow Vercel access to the `chessnox` repository.
4. Pick `chessnox` and confirm. The production branch should be `main`.
5. Make a tiny test change on GitHub (for example edit README.md) and check a new deployment appears under **Deployments** in Vercel.

Until this is done, changes on GitHub won't reach the live site.

## 3. Editing the site with ChatGPT

1. Go to chatgpt.com/codex and connect your GitHub account.
2. Create an environment and pick the `chessnox` repository.
3. Ask for changes in plain English, for example: "Replace the three feature placeholders with puzzle trainer, opening explorer and game review."
4. When it's done, click **Create PR**.
5. Open the pull request on GitHub. Vercel adds a **preview link** so you can check the change first.
6. If it looks right, click **Merge pull request**. The live site updates in about a minute.

Tips:
- ChatGPT reads `AGENTS.md` for the site rules, so you don't need to explain them each time.
- Codex uses Dad's ChatGPT allowance. Small, clear requests use less of it than "redesign the whole site".
- If a change breaks something, Vercel can switch back to an earlier version: Deployments, pick an older one, then **Promote to Production**.
- You can also edit the files directly on your PC (in Notepad or VS Code) and check them by opening index.html. To publish those edits, upload the changed files to GitHub the same way as in section 1.

## 4. Selling Chessnox (shop link)

The plan is to take payments through a shop service that also delivers the download after payment, for example Gumroad, Lemon Squeezy or a Stripe Payment Link. Talk to Dad about which one, as the account will need to be in his name.

When you have a checkout link, open `config.js` and fill in:
- `shopLink`: the checkout link
- `price`: for example "£19"
- `priceNote`: for example "One-off payment. Free updates."

Until `shopLink` is filled in, the Buy buttons say "Coming soon".

## 5. Contact email

The footer currently shows hello@chessnox.com, but that mailbox doesn't exist yet, so it needs changing.

What we decided to start with: a free Gmail address that's clearly Chessnox, for example chessnox.help@gmail.com or chessnoxsupport@gmail.com.
- Set it up with Dad, and use his phone number as the recovery option so the account can't be lost.
- Then change `contactEmail` in `config.js` to the new address.
- Use the same address for the shop account, so customer questions and sales emails all arrive in one place.

Options for later, once sales start:
- **Namecheap Private Email, Starter plan:** about $15 a year for one hello@chessnox.com mailbox that works in any email app. Its email records go in Vercel (Domains), not Namecheap, because Vercel now runs the domain's settings.
- **Zoho Mail free plan:** free hello@chessnox.com, but only usable on Zoho's website and Zoho's own phone app.
- Either way, the Gmail can then forward to the new address, and the site change is one line in config.js.
