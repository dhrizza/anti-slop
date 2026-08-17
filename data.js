// Underrated Media, source data
// quadrant: 'unseen-quality' | 'seen-quality' | 'unseen-slop' | 'seen-slop'
//
// Two halves per source:
//   content  -> a SPECIFIC piece of content { title, url, thumb? }
//               thumb auto-derives from the video URL if omitted.
//   channel  -> the channel's YouTube URL + avatar image
//
// Leave content or channel empty ("") to show a blank slot to fill later.

const SOURCES = [
  {
    name: "Interintellect",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@interintellect",
    channelAvatar: "https://yt3.googleusercontent.com/V5kzWh0a5c5u6JqSjGuPy1V-f_5y5QpIffNxOHa0ksGFUU-4a6W6ICpstED6RA1DaA6wXT37yQ=s900-c-k-c0x00ffffff-no-rj",
    content: {
      title: "Kevin Kelly: The Art of Living",
      url: "https://youtu.be/pPa2tYDjoXc"
    },
    desc: "Long, thoughtful conversations. Kevin Kelly on designing your own game of life, at 2,248 views."
  },
  {
    name: "Mercatus Center",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@MercatusCenter",
    channelAvatar: "https://yt3.googleusercontent.com/5YBtwQbxFquOufNMzt0_TeuUaV8pLuZdyrIEKxX0-oS1ENotDbYCXJanVmL0eUAtlG5dz9s4Vg=s900-c-k-c0x00ffffff-no-rj",
    content: {
      title: "Paul Graham on Ambition, Art, and Evaluating Talent",
      url: "https://www.youtube.com/watch?v=cma-CXWT1F8"
    },
    desc: "Conversations with Tyler. Deep, unhurried interviews. The Paul Graham one sits at 17k views."
  },
  {
    name: "Stanford eCorner",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@eCorner",
    channelAvatar: "https://yt3.googleusercontent.com/FrI08KCkMoaluAWywjkFSsvH-OHkgIddunJo5sqMppgBDmWpgkRtELsWb0kqe1lUVwOahYaBTQ=s900-c-k-c0x00ffffff-no-rj",
    content: null,
    desc: "Unhurried talks from founders, VCs and builders. Dense, practical, zero hype."
  },
  {
    name: "Apple Music",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@AppleMusic",
    channelAvatar: "https://yt3.googleusercontent.com/7i03iZXg95RW7FUl6e2IsKAYW38PYeCLnot68lh1iRWgiPedFUNiPGd-0w00HZOcHXs9tOH3ig=s900-c-k-c0x00ffffff-no-rj",
    content: null,
    desc: "Beautifully shot live sessions and artist films. Stunning production, low viewership."
  },
  {
    name: "Real Stories",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@RealStories",
    channelAvatar: "https://yt3.googleusercontent.com/XVsObJGPeyedzNW9FNh5p1nbbxSVy9sjD5nrRnClicpVAAzIqWl0YaQY3QkIi32hOm3zccFXTQ=s900-c-k-c0x00ffffff-no-rj",
    content: null,
    desc: "Full-length, award-winning documentaries, including Louis Theroux, at a fraction of their deserved views."
  }
];
