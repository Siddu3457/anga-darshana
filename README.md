# Amrita Darshanam (IKS project, v1)
Static site, no backend. Double-click `index.html` to open it.

## Pages and features
- Home, Library (30 practices with search, goal, body part and level filters), Surya Namaskara (12-step lesson), Routines (routine builder), Planner (streaks and a year calendar), Sources, Roadmap.
- Guided practice: step-by-step walkthrough, timed hold with a breath pacer, logged to the planner.
- Each practice lists cautions and who should avoid it, and can be shared by link or printed as a card.
- Works offline and can be installed (service worker over http/https).
- Language switcher (menu at the top right): Hindi, Kannada, Tamil, Telugu, Marathi, Bengali, Gujarati, Malayalam, Spanish, French. Sanskrit names and verses are never translated. The interface, practice meanings, steps, benefits, cautions, who-should-avoid texts and the Sources and Roadmap details are translated; the Library search also matches words in the selected language. All translations are machine-generated and should be checked by a fluent reader.

## Editing
- Content lives in `data/*.json`. `data/bundle.js` is the same content packaged so the site works from file:// without a server. After editing a JSON file run `node build-bundle.js`.
- After changing any file that the site loads, run `node build-sw.js` so offline copies refresh (it rewrites `sw.js` with a new version).
- Translations are in `js/lang/<code>.js`. Keys are the English strings; `{}` in a key stands for a number or name that changes. To add a string, add it to every language file.
- Planner data is stored in localStorage (keys `iks-planner-v1`, `iks-guided-v1`, `iks-surya-v1`, `iks-lang`). Nothing is sent anywhere.
- Practice images are AI-generated (see `media/README.md`).
