# Julia Lindström – Portfolio

My portfolio and CV as a single-page React app. It presents my projects with links to the live sites and the code, and shows live data about each repo from the GitHub API.

**Live:** [cv-julialindstrom.vercel.app](https://cv-julialindstrom.vercel.app)

## Features

- **Project cards** with a description, tech stack, live link and code links
- **Live GitHub data:** main language and latest update for each project
- **"More on GitHub":** my most recently updated public repos that aren't already shown as projects
- **About, experience, skills and education** on the same page
- **Theme picker** for changing colors and heading font, with a contrast check
- **Responsive design** for mobile and desktop

## Tech

| Part | Used for |
|---|---|
| React | Components and rendering |
| Vite | Development server and build |
| CSS | Grid, flexbox, custom properties and animations |
| GitHub REST API | Live repo data |
| Vercel | Deployment |

## How the GitHub integration works

1. `useGithub.js` fetches my public repos from `GET /users/{username}/repos`.
2. Group projects live on other accounts, so they are fetched one by one from `GET /repos/{owner}/{repo}`.
3. Each project in `data.js` is matched with its repo through the GitHub link.
4. `Github.jsx` shows the result on the project cards and in the "more on github" section.

A few choices behind it:

- **No token.** Everything in the frontend is visible to visitors, so the site only uses public data.
- **Caching.** GitHub allows 60 requests per hour and IP address without a token. The result is saved in `localStorage` for one hour to stay within that.
- **It works without GitHub.** If the API can't be reached, the page shows older saved data, or just leaves the GitHub parts out.

## Getting started

```bash
git clone https://github.com/13jel/portfolio.git
cd portfolio
npm install
npm run dev
```

Build for production with `npm run build`.

## Editing the content

All text, projects and links are in `src/data.js`. A project looks like this:

```js
{
  name: "Project name",
  blurb: "Short description.",
  live: "https://example.com",                 // optional
  repo: "https://github.com/user/repo",        // optional
  repoApp: "https://github.com/user/app-repo", // optional, for projects with two repos
  stack: ["React", "CSS"],
  featured: true,                              // larger card at the top
}
```

## Make it your own

1. Run `npm run dev` and press **Customize** in the corner.
2. Choose a color theme, or pick your own background, text and accent color. All other shades are calculated from those three.
3. Choose a heading font.
4. Press **Copy theme** and replace the `export const theme` line in `src/theme.js`.

The panel warns you if the text gets hard to read, based on the WCAG AA contrast level of 4.5:1. Regular visitors never see the panel. To try it on the published site, add `?customize` to the address.

Then replace the content in `src/data.js` and the images in `public/` with your own. The GitHub data follows the GitHub link in your profile.

## Files

```
src/
  App.jsx         The page and its sections
  App.css         Layout and styling
  data.js         All content
  useGithub.js    Fetches and caches data from the GitHub API
  Github.jsx      Components that show the GitHub data
  Github.css      Styling for the GitHub parts
  theme.js        Your chosen theme
  themeTools.js   Color themes, fonts and contrast check
  ThemePicker.jsx The panel for choosing a theme
  ThemePicker.css Styling for the panel
  index.css       Original colors and fonts
public/           Images
```

## License

The code is released under the [MIT License](LICENSE). You are welcome to use it for your own portfolio, as long as you keep the license text.

**The license does not cover my personal content:**

- The photo and other images in `public/`
- The texts in `src/data.js`, such as my bio, experience and project descriptions

Please replace these with your own before you publish your site. The GitHub logo belongs to GitHub and follows [their guidelines](https://github.com/logos).

## Contact

- [LinkedIn](https://www.linkedin.com/in/juliaelindstrom)
- [GitHub](https://github.com/13jel)
- juliaelindstrom@outlook.com