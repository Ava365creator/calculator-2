# Simple Calculator Webapp\n\nThis is a minimal static calculator webapp (HTML/CSS/JS) intended for deploying to GitHub Pages.\n\n## What\n- `index.html` — UI and buttons\n- `css/styles.css` — simple styling\n- `js/app.js` — calculator logic and keyboard support\n\n## Test locally\nOpen `index.html` in your browser, or use VS Code Live Server for a quick local server.\n\n## Deploy to GitHub Pages (manual) — commands for cmd.exe\n1. Create a new repository on GitHub (e.g. `calculator`).\n2. In your project folder run (Windows `cmd.exe`):\n\n```
REM initialize local repo (if not already)
git init
git add .
git commit -m "Initial: simple calculator"
REM replace <your-remote-url> with the HTTPS repo URL, e.g. https://github.com/youruser/calculator.git
git remote add origin <your-remote-url>
git branch -M main
git push -u origin main
```
\n3. On GitHub: Repository -> Settings -> Pages -> Source: choose `main` branch and `/ (root)` folder, then Save. The site will be published shortly at `https://<your-username>.github.io/<repo-name>/`.\n\n## Notes\n- The JS uses a lightweight safety check before evaluating the expression, but don't paste untrusted input.\n- If you prefer automatic deploys via `gh-pages`, I can add a `package.json` and npm workflow — tell me if you'd like that.\n