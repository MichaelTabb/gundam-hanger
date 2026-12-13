# Gundam Hangar

A single-page fan site about Gundam: the timelines, the pilots (with flip cards), a beginner's guide to the Gundam Card Game, starter decks and a few hidden easter eggs.

## Files

- `index.html` – the page content
- `style.css` – all the styling (colours, layout, card flips, phone layout)
- `script.js` – the pilot, timeline and deck data, plus the flip cards and easter eggs
- `images/` – the pilot pictures (a front and back for each pilot)

Keep these together in the same folder, with the same names, so the page can find them.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `gundam-hangar`).
2. Upload everything in this folder, including the `images` folder.
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then save.
5. After a minute or two the site will be live at `https://YOUR-USERNAME.github.io/gundam-hangar/`.

## Notes

- To change a pilot's picture, replace its file in `images/` (keep the same file name), or edit the `IMG` and `BIMG` lists near the top of `script.js`.
- Gundam and all related names belong to Sunrise / Bandai. This is an unofficial fan page, and the pilot pictures are fan-collected images. If a rights holder ever asks, swap the pictures for your own.
- GitHub Pages sites are public. A private repository does not make the website private.
- The page loads fonts from Google Fonts, so it needs an internet connection to look exactly right.
