# Xinchen Zhou

English academic homepage for GitHub Pages. Plain HTML, CSS, and JavaScript, with no build step and no third-party runtime dependencies.

## On this page

- Biography, portrait, and three research themes
- Thirteen works from the public ORCID record, with type filters, DOI links, and BibTeX copy or download
- Education and appointments, current projects, honors, and academic service
- Email and the official faculty profile
- Mobile navigation, keyboard access, and print styles

## Local preview

Open `index.html` directly, or, with Node.js installed, run:

```sh
npm run preview
```

Then visit `http://127.0.0.1:4173`. Press `Ctrl+C` to stop. The preview command uses only Node.js built-ins, so `npm install` is not required. Copying a citation works on GitHub Pages (HTTPS) and on localhost. If the browser blocks the clipboard, the dialog asks you to copy the selection manually.

## Publish on GitHub Pages

1. Create a public repository. Use `YOUR_USERNAME.github.io` for a personal site, or any repository name for a project site.
2. Push these files to the `main` branch. Keep `assets/` and `.github/workflows/pages.yml`.
3. In the repository, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Pushing to `main` runs **Deploy academic homepage to GitHub Pages**. You can also start that workflow from **Actions**.
5. The deployed URL is `https://YOUR_USERNAME.github.io/` for a user site, or `https://YOUR_USERNAME.github.io/REPOSITORY/` for a project site.

```sh
git init
git add .
git commit -m "Create academic homepage"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
git push -u origin main
```

You can also publish with **Deploy from a branch → main → /(root)**. That path does not need the Actions workflow.

Official guide: [Configuring a publishing source for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Updating the site

| File | What to edit |
| --- | --- |
| `index.html` | Biography, experience, projects, honors, and contact details |
| `app.js` | Publication list, BibTeX fields, and page interactions |
| `styles.css` | Color, type, and responsive layout |
| `assets/portrait.jpg` | Portrait. Keep the filename when replacing it |
| `.github/workflows/pages.yml` | GitHub Pages deployment |

An asterisk after an author marks the corresponding author. BibTeX author fields omit that mark.

## Sources

Profile text, the seven works, projects, and honors follow the [School of Physics faculty page](https://jcxb.usst.edu.cn/2026/0608/c18155a366286/page.htm), last updated on **May 29, 2026**. The School of Physics sits within the Faculty of Basic Sciences. English names follow the [faculty’s English introduction](https://jcxb.usst.edu.cn/18104/list.htm). The portrait comes from the earlier faculty profile and has not been retouched.

DOIs were checked against publisher pages and public bibliographic records. Diagrams are original illustrations of the research themes, not experimental data. The page does not add unconfirmed openings, group members, citation counts, or a GitHub account.

The page uses system fonts and local files only. It does not load remote fonts, analytics, or image hosts.
