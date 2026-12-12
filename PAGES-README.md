# Tanvi Chiman — Portfolio Website

This folder is ready for **GitHub Pages**.

| File / folder | What it is |
|---|---|
| `index.html` | The complete website (design, illustrations, styles and scripts all in one file). This is what gets published. |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are. Keep it. |
| `source/` | The editable React project. Not needed for publishing; keep it for future changes. |

## Publish on GitHub Pages
1. Create a **public** repository on github.com (name it `YOUR-USERNAME.github.io` for the address `https://YOUR-USERNAME.github.io`).
2. Unzip this file. On the repository page click **Add file → Upload files** and drag in **everything inside the unzipped folder** (`index.html`, `.nojekyll`, `README.md` and the `source` folder). Click **Commit changes**.
   - If Windows hides `.nojekyll`, create it on GitHub instead: **Add file → Create new file**, name it `.nojekyll`, leave it empty, commit.
3. Go to **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, Folder: **/ (root)** → **Save**.
4. Wait 1–2 minutes. Your site is live at the address shown on that page.

## Activate the contact form (once)
Send yourself one test message through the site's contact form. FormSubmit emails
tanvivchiman@gmail.com a confirmation link — click it. After that, every enquiry
arrives in your inbox.

## Editing the site later
All text, links, projects, experience and contact details are in `source/src/data/site.js`.
Then, inside the `source` folder:

```
npm install
npm run build:pages
```

This rebuilds `index.html` in the folder above `source/`. Upload the new `index.html` to GitHub.
