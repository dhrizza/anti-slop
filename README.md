Homepage: https://dhrizza.github.io/anti-slop/

# The Quiet Corner

An **anti-slop** index: a curated list of sources producing genuinely good, tasteful content that your algorithm won't push to you.

## Why

Algorithms optimise for engagement, not taste. The Quiet Corner maps content on two axes — **quality** and **attention** — and points you to the top-left: good work almost nobody sees.

- **The Quiet Corner** — tasteful & under-seen. The whole point of the site.
- **Worth Your Feed** — tasteful & widely seen. Your algorithm already shows you these.
- **The Irrelevant** — sloppy & unseen. Leave it be.
- **The Slop** — sloppy & everywhere. The rage-bait we're cutting through.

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
  quadrant: "unseen-quality",   // see tags below
  url: "https://example.com",
  desc: "What makes it great, and why it's overlooked.",
  why: "A one-line reason it deserves your attention."
}
```

Quadrants: `unseen-quality`, `seen-quality`, `unseen-slop`, `seen-slop`.

Or open an issue and nominate a source. Human taste only.
