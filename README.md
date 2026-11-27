# HEXMACHIA — GitHub Pages thesis

A minimal, witchy-academia styled thesis website built with HTML, CSS, and JavaScript. No build step required.

## Preview
Open `index.html` in a browser. To verify all media locally, you can also serve the folder with `python -m http.server 8000` and visit `http://localhost:8000`.

## Publish to GitHub Pages
1. Create a new GitHub repository, or open your existing thesis repository.
2. Upload **the contents** of this directory to the repository root: `index.html`, `styles.css`, `script.js`, `media.js`, `favicon.svg`, the `media/` folder, and `.nojekyll`.
3. In GitHub, choose **Settings → Pages → Deploy from a branch** and select `main` and `/(root)`.
4. Open the GitHub Pages URL after deployment.

## Original images & GIFs
The 17 embedded visuals in `HEXMACHIA.zip` were imported in their original positions. Twelve PNGs are included as PNGs. The five animated GIFs were converted to smaller, muted, looping MP4 videos to improve website performance. Their first frames are included as `.webp` posters.

A browser with reduced-motion enabled will **not** autoplay the demonstrations; visitors can still use the video controls.

The original GIF files are not bundled in this optimized website ZIP. Keep your uploaded `HEXMACHIA.zip` as the source archive.

## Replacing any media
Update paths in `media.js`. Files should be placed in the `media/` folder. If you replace an MP4 video, also update its matching `-poster.webp` thumbnail or remove that attribute in `script.js`.

All paths are relative, so the site works under GitHub Pages project repository URLs (e.g. `username.github.io/thesis/`).
