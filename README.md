# JSON-Driven Personal Portfolio Website (IT 110 Final Project)
**Author:** Jeah L. Labastida, Caraga State University

## Description
A personal portfolio whose content comes from `data/portfolio.json`.

## Technologies
HTML5, CSS3, vanilla JavaScript, JSON, Google Fonts, GitHub Pages

## Features
Mobile menu, saved dark/light mode, back-to-top, active navigation, scroll fade-in, form validation (opens an email draft), loading, error and retry states.

## Folder structure
`index.html`, `README.md`, `data/portfolio.json`, `css/style.css`, `js/script.js`, `images/`

## Run locally
Open the folder in VS Code, install Live Server, right-click `index.html`, choose **Open with Live Server**.

## How it works
1. `loadPortfolio()` calls `fetch("data/portfolio.json")` and waits with `await`.
2. It checks `response.ok`, then parses with `response.json()`. `try/catch` shows errors.
3. `render()` loops over the arrays, creates elements and appends them to the containers.

## Editing content
Edit `data/portfolio.json`, save and refresh. Use double quotes, commas between items, no trailing commas. Add objects to `projects`, `education` or `socialLinks`; add skills to a category's `items`. Replace images in `images/` using the same filenames.

## Deploy with GitHub Pages
1. Create a public repository named `labastida-jeah-portfolio`.
2. Upload the contents of this folder (index.html at the root).
3. Commit in meaningful steps, such as "Add portfolio data".
4. Open Settings, then Pages. Choose Deploy from a branch, `main`, `/(root)`, and Save.
5. Wait, then copy the live URL. Test loading, images, links, mobile layout and the console.

## Links (replace before submission)
- Repository: https://github.com/YOUR_USERNAME/labastida-jeah-portfolio
- Live site: https://YOUR_USERNAME.github.io/labastida-jeah-portfolio/

## Credits and acknowledgments
Fonts: Lora and DM Sans (Google Fonts). ChatGPT and Claude (AI assistants) helped write the code and explanations. Temporary images must be replaced.
