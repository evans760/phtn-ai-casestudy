# phtn.ai case study (v8), static site

A single scrolling web page built from `deck-v8.html`. Plain HTML, CSS and a few lines of JS. No build step.

```
index.html      the page
css/site.css    all styles
js/site.js      click to play for the three videos
assets/         optimized images (WebP/JPG), video posters, logos, og-image.jpg
video/          three H.264 MP4s (web optimized, faststart)
.nojekyll       tells GitHub Pages to serve files as is
```

## Publish on GitHub Pages

1. On github.com, click **New repository**. Name it (for example `phtn-case-study`), set it to **Public**, and click **Create repository**.
2. On the new repo page, click **uploading an existing file** (or **Add file > Upload files**).
3. Drag in everything inside this folder: `index.html`, `README.md`, `.nojekyll`, and the `assets`, `css`, `js` and `video` folders. On a Mac, press Cmd+Shift+. in Finder to see `.nojekyll`. If it doesn't upload, the site still works; it's optional here.
4. Click **Commit changes**.
5. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, then choose **main** and **/ (root)**, and click **Save**.
6. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Notes

- All paths are relative, so the site works at any address.
- For the best link previews on LinkedIn and Slack, you can change `og:image` in `index.html` to the full URL once the site is live, for example `https://<your-username>.github.io/<repo-name>/assets/og-image.jpg`.
- To preview locally, run `python3 -m http.server 8000` in this folder and open the address it prints.
