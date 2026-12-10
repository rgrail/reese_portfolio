# Reese Grailer — Data Analytics Portfolio

A responsive, dark-themed static portfolio built with HTML, CSS, and vanilla JavaScript. It is designed for GitHub Pages and requires no build tools, framework, or paid hosting.

## Files

- `index.html` — page structure and project content
- `styles.css` — responsive visual design
- `script.js` — project detail modals, project filters, mobile navigation
- `assets/favicon.svg` — site icon

## Publish with GitHub Pages

1. Create a new GitHub repository. A good name is `reese-grailer-portfolio` (or `YOUR_GITHUB_USERNAME.github.io` for a user site).
2. Extract this folder and upload the files **inside** it to the root of the repository. `index.html` should be at the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages settings.

## Personalize before publishing

Open `index.html` and replace:
- `YOUR_EMAIL@example.com` with the email address you want public.
- `YOUR_GITHUB_USERNAME` in the GitHub profile link.
- The education labels if you want the exact degree titles and school names shown.

The hero and project descriptions are written from the information available about your background. Review each description before publishing, especially project scope and status.

## Add repository links to projects

Open `script.js`. Each project is an object in the `projects` collection. The Premier League Shot Analysis project is already linked to its public repository. For other projects, add a `repo` property to the relevant project, for example:

```js
football: {
  // existing fields...
  repo: "https://github.com/YOUR_GITHUB_USERNAME/your-project-repo"
}
```

Then in the click handler, after `const repo = document.querySelector("#modal-repo");`, replace `repo.hidden = true;` with:

```js
if (project.repo) {
  repo.href = project.repo;
  repo.hidden = false;
} else {
  repo.hidden = true;
}
```

You can also edit project descriptions, tools, and status messages directly in `script.js`.

## Notes

- The site uses Google Fonts when a connection is available; system fallbacks are included.
- No analytics trackers, forms, external JavaScript libraries, or fabricated project metrics are included.
- Project artwork is created with CSS/SVG elements in the page, so no project screenshots are required to get started.
