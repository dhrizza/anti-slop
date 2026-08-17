# Underrated Media

Anti-slop you would never find. A map of genuinely good content the algorithm will not push to you.

## The map

Two axes, **quality** and **attention**, four corners:

- **Underrated**, tasteful and under-seen. The whole point of the site.
- **Worth your feed**, tasteful and widely seen. Your algorithm already shows you these.
- **Irrelevant**, sloppy and unseen. Leave it be.
- **The slop**, sloppy and everywhere. The rage-bait we are cutting through.

## Structure

- `index.html`, the page
- `style.css`, styling
- `data.js`, the curated source list (edit me to add sources)
- `script.js`, filtering, division rendering, and image embedding
- `favicon.svg`, the site icon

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
  channelUrl: "https://www.youtube.com/@handle",
  channelAvatar: "https://...avatar.jpg",  // optional, grab from the channel page
  content: {
    title: "A Great Piece",
    url: "https://www.youtube.com/watch?v=...",   // thumbnail auto-derives
  },
  desc: "What makes it great."
}
```

Quadrants: `unseen-quality`, `seen-quality`, `unseen-slop`, `seen-slop`.

Leave `content` or `channelUrl` as `null` to show a blank slot to fill later.
Or open an issue to nominate a source. Human taste only.
