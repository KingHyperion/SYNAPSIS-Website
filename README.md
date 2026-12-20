# SYNAPSIS trailer page

A one-page countdown to the public launch. Plain HTML, CSS and JS, no build step.
Open `index.html` in a browser, or upload the folder to any static host.

```
index.html          the page (includes the calendar links)
css/trailer.css      design brief, colours and fonts at the top
js/trailer-countdown.js  the launch time, countdown and wax level
js/trailer-main.js       theme toggle and calendar menu
assets/             logo and the two wax shapes
```

## Changing the launch moment
Edit these together:
1. First line of `js/trailer-countdown.js`: `new Date('2027-02-14T12:00:00-05:00')`. `-05:00` is Eastern Standard Time, correct for February. For a date between mid-March and early November use `-04:00`.
2. The `<time>` tag, title and descriptions in `index.html`.
3. The two "Add to calendar" links in `index.html`: Google's link uses `dates=20270214T170000Z/20270214T180000Z` and the .ics link has `DTSTART:20270214T170000Z` (both are UTC, so 12:00 PM EST = 17:00).

## The rising wax
The wax pool at the bottom rises as launch approaches. It starts rising from `WARM_START` in `js/trailer-countdown.js` (December 20, 2026) and is at full height on launch day.

## Launch day
At zero the countdown becomes "We're live." with a button that reloads the page. A visitor who was watching the clock is reloaded automatically once, after a random 8 to 30 seconds. That only helps if you have already swapped in the full site's files; until then the page just shows "We're live" again.
Switching over: replace this folder's files with the full site's (`index.html`, `css/`, `js/`, `assets/`). Delete any leftover trailer files such as `js/trailer-countdown.js` so nothing stale is served.

## Notes
- The countdown reads each visitor's device clock. Someone with a wrong clock sees a wrong time; the "That's 9:00 AM PST where you are" line is computed from the same fixed launch instant, so it's always correct for their time zone.
- Fonts load from Google Fonts. If they can't load, the page falls back to system serif, sans and cursive fonts.

## If it looks unstyled on the host
That means the page is loading a different `css/` file than the one in this folder. Open `your-site-url/css/trailer.css` directly in the browser: you should see this project's CSS beginning with "Design brief ... the lamp warming up". If you get a 404, the file wasn't uploaded to the repo. If you see something else, an old file is cached: hard-refresh (Ctrl+Shift+R) and wait a few minutes, since GitHub Pages caches files briefly.
