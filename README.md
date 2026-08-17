# Underrated Media

Anti-slop you'd never find. A map of genuinely good, tasteful content that the algorithm won't push to you.

## The map

Two axes — **quality** and **attention** — four corners:

- **Underrated** — tasteful & under-seen. The whole point of the site.
- **Worth your feed** — tasteful & widely seen. Your algorithm already shows you these.
- **Irrelevant** — sloppy & unseen. Leave it be.
- **The slop** — sloppy & everywhere. The rage-bait we're cutting through.

## Structure

- `index.html` — the page
- `style.css` — styling
- `data.js` — the curated source list (edit me to add sources)
- `script.js` — filtering & quadrant interactions

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Add a source

Add an object to `SOURCES` in `data.js`:

```js
{
  name: "Channel Name",
  quadrant: "unseen-quality",   // see below
  url: "https://example.com",
  desc: "What makes it great, and why it's overlooked."
}
```

Quadrants: `unseen-quality`, `seen-quality`, `unseen-slop`, `seen-slop`.

Or open an issue and nominate a source. Human taste only.
