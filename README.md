# SYNAPSIS website

Plain HTML, CSS and JS. No build step.

**Open it:** double-click `index.html`, or upload the whole folder to GitHub Pages (or any static host).

```
index.html          all four views (Home, SLCR, Pathways, Who We Are), switched by the URL hash
css/styles.css      design brief and tokens at the top, then layout and components
js/main.js          theme toggle, page routing, skip link
js/animations.js    floating math and science words on the SLCR page
assets/             logo, wax shapes cut from the lamp photo, HCB logo and pattern
```

## Where to change things
- **Colours:** the custom properties at the top of `css/styles.css`. Each page overrides the same set: `:root` (home), `body.pw` (Pathways), `body.slcr` (SLCR), `.hcb` (red section).
- **Wax colour:** `--wax` in `:root`. The two wax shapes in `assets/` are green images; recolour them in an image editor.
- **Fonts:** the Google Fonts `<link>` in `index.html` and the `--serif`, `--sans`, `--script`, `--book` variables.
- **Placeholders to fill in:** the Donate, Get involved and Contact links (all point at `#top`), and the "details coming soon" boxes on SLCR and Pathways. The SLCR and Pathways descriptions are generic wording until you write the real ones.
