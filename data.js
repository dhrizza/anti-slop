// Underrated Media — source data
// quadrant: 'unseen-quality' | 'seen-quality' | 'unseen-slop' | 'seen-slop'
//
// Each source shows TWO halves:
//   channel   -> the channel's main YouTube URL (or blank to fill in later)
//   content   -> a SPECIFIC piece of content from that channel (or blank to fill in later)
//                { title, url }  — url can be a watch or share link
//
// Leave channel or content empty ("" / null) if you haven't found one yet —
// the UI will show a blank slot for you to fill.

const SOURCES = [
  {
    name: "Interintellect",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@interintellect",
    content: {
      title: "Kevin Kelly: The Art of Living",
      url: "https://youtu.be/pPa2tYDjoXc"
    },
    desc: "SuperSaloons — long, thoughtful conversations with remarkable minds (this one: Kevin Kelly on designing your own game of life). 2,248 views for a talk this good says everything."
  },
  {
    name: "Mercatus Center",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@MercatusCenter",
    content: {
      title: "Paul Graham on Ambition, Art, and Evaluating Talent",
      url: "https://www.youtube.com/watch?v=cma-CXWT1F8"
    },
    desc: "Conversations with Tyler — long-form, deeply interesting interviews. This Paul Graham one (17k views) is exactly the kind of thoughtful exchange the feed never shows you."
  },
  {
    name: "Stanford eCorner",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@eCorner",
    content: null,
    desc: "Long, unhurried talks from founders, VCs and builders — Stanford's entrepreneurship archive. Dense, practical, zero hype."
  },
  {
    name: "Apple Music (YouTube)",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@AppleMusic",
    content: null,
    desc: "Beautifully shot live sessions, documentary-style artist films and audio-visual performances. Stunning production, shockingly low viewership."
  },
  {
    name: "Real Stories",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@RealStories",
    content: null,
    desc: "Full-length, award-winning documentaries — including Louis Theroux's catalog — that get a fraction of the views their quality warrants."
  },
  {
    name: "Goldman Sachs",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@goldmansachs",
    content: null,
    desc: "Exchanges, Talks at GS, and genuine economic analysis. Institutions quietly publishing their best thinking in video form."
  },
  {
    name: "FRONTLINE PBS",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@frontline",
    content: null,
    desc: "Careful, well-researched documentary journalism from an outlet bad at pushing its best work — and peers who undersell themselves."
  },
  {
    name: "Diary of a CEO",
    quadrant: "unseen-quality",
    channel: "https://www.youtube.com/@DiaryofaCEO",
    content: null,
    desc: "Proper video production for long-form conversations. Beautiful work that still struggles to break out of the podcast niche."
  },
  {
    name: "Kurzgesagt",
    quadrant: "seen-quality",
    channel: "https://www.youtube.com/@kurzgesagt",
    content: null,
    desc: "Explainer science at its finest — obsessive animation, honest research. Your algorithm has almost certainly shown you this one already."
  },
  {
    name: "Vox",
    quadrant: "seen-quality",
    channel: "https://www.youtube.com/@Vox",
    content: null,
    desc: "Well-crafted, essay-style video journalism. Big reach, and deservedly so — a good example of the Worth Your Feed corner."
  }
];
