# Amrita Darshanam (IKS project, v1)
Static site, no backend. Double-click `index.html` to open it.
- Content lives in `data/*.json`. `data/bundle.js` is the same content packaged so the site works from file:// without a server. After editing a JSON file, regenerate it: `node build-bundle.js`.
- Pages: Home, Library, Surya Namaskara, Planner, Sources, Roadmap.
- Planner data is stored in localStorage.
- Demo media slots: put your own or public-domain files in `media/` (none included).
