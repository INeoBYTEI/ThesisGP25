# Hexmachia — Thesis Report Website

This static website is ready to publish with GitHub Pages.

All 17 figures are embedded **directly in `index.html`** using standard `<img>` and `<video>` tags, so they will display even if JavaScript does not run. Eleven figures previously labeled “Illustration · page X” have been filled from the matching files in `media/`. The first six images were also made independent of the JavaScript media loader. Five animations use small MP4s with poster images.

## Publish

1. Upload the contents of this folder (not the enclosing folder) to the root of your GitHub repository.
2. In GitHub **Settings → Pages**, choose **Deploy from a branch** → `main` → `/ (root)` and save.
3. The page appears at your GitHub Pages URL once GitHub finishes deploying.

## Replacing a figure

Each figure in `index.html` contains a normal `img` or `video` element with a `src` like `media/hud-reticle.png`. Replace the file in the `media/` folder (same filename) or edit that one `src` to point to your new asset.

All article text is preserved from the provided HTML. No build system is required.
