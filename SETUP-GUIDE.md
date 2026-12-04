# Setup guide

This package contains a GitHub profile README and a separate static preview website in a dark theme with sky-blue accents. The preview is a visual presentation of the README, not a personal portfolio. The background MP4 is used by the website; GitHub README pages use compatible SVG animations instead.

## 1. Create your GitHub profile repository

1. Sign in to GitHub as `sudalaidevv`.
2. Create a new **public** repository named exactly `sudalaidevv` (the same as your username).
3. Add a README when creating it, or upload the included `README.md` afterward.

## 2. Upload the profile README and assets

1. From this project folder, upload `README.md` and the complete `assets` folder to the root of the profile repository.
2. Commit the changes. GitHub will display the README on your profile.
3. Keep the `assets` directory beside `README.md`; the README image paths are relative to it.

## 3. Preview the website locally

Open `index.html` in a modern browser. The included video plays muted, loops, and is inline on mobile. A local static server also works, for example `python -m http.server 8000`, then open `http://localhost:8000` from this folder.

## 4. Publish the preview with GitHub Pages

1. Create a separate public repository for the preview, for example `sudalaidevv/profile-preview`.
2. Upload `index.html`, `style.css`, `script.js`, and the complete `assets` directory to its root.
3. Open the repository’s **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish. The address will usually be `https://sudalaidevv.github.io/profile-preview/`.

The video is 5.1 MB. GitHub Pages can serve this static asset, but large video files increase loading time and repository size. Keep the original video filename as `assets/galaxy-background.mp4`, or update the `<source>` path in `index.html` when replacing it.

## 5. Update project links

Edit the project rows in `README.md` and the matching project cards in `index.html`. Each card’s View Code and Live Demo links are independent. Python Tasks and JavaScript Tasks are code-only and do not have demo links. SkillBridge AI is marked **Upcoming / In Development**; update its status only when that changes.

## 6. Replace the galaxy video

1. Put the replacement MP4 in `assets/` and name it `galaxy-background.mp4`.
2. Keep the `<video>` attributes `autoplay muted loop playsinline` so browsers can start it automatically where allowed.
3. If the file has a different name, change the `<source src="...">` in `index.html`.
4. Commit and publish the updated files.

## Notes

- GitHub README does not reliably autoplay video. Its orbit, workspace, globe, and horizon visuals are self-contained SVG animations.
- Contribution cards, streak, top languages, contribution graph, visitor counter, and repository count come from external services. External availability, API limits, privacy settings, and caching can affect these images. Statistics are not hardcoded.
- To update the visitor count, the README uses Komarev’s counter with the GitHub username `sudalaidevv`.
- The site uses Google Fonts when network access is available and falls back to system fonts.


