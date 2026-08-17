// The Quiet Corner — source data
// quadrant: 'unseen-quality' | 'seen-quality' | 'unseen-slop' | 'seen-slop'
// Dropdown: pick 'unseen-quality' (the Quiet Corner) for the buried gems.

const SOURCES = [
  {
    name: "Stanford eCorner",
    quadrant: "unseen-quality",
    url: "https://ecorner.stanford.edu/",
    desc: "Long, unhurried talks from founders, VCs and builders — Stanford's entrepreneurship archive. Dense, practical, zero hype. Decades of gold sitting at very low view counts.",
    why: "A world-class archive of founder wisdom that the algorithm never surfaces."
  },
  {
    name: "Apple Music (YouTube channel)",
    quadrant: "unseen-quality",
    url: "https://www.youtube.com/@AppleMusic",
    desc: "Beautifully shot live sessions, documentary-style artist films and audio-visual performances. Often stunning production, surprisingly low viewership outside the big drops.",
    why: "Immaculate production quality searching for the audience it deserves."
  },
  {
    name: "Real Stories (Louis Theroux docs)",
    quadrant: "unseen-quality",
    url: "https://www.youtube.com/@RealStories",
    desc: "Full-length, award-winning documentaries — including Louis Theroux's catalog — that get a fraction of the views their quality warrants. Some subscribers, very little reach.",
    why: "Masterclass documentaries with near-zero algorithmic push."
  },
  {
    name: "Goldman Sachs (talks & insight)",
    quadrant: "unseen-quality",
    url: "https://www.goldmansachs.com/insights/",
    desc: "Exchanges, Talks at GS, and genuine economic/financial analysis. People sleep on institutions quietly publishing their best thinking in video form.",
    why: "Top-tier institutional analysis nobody sets out to watch."
  },
  {
    name: "Legacy media long-form",
    quadrant: "unseen-quality",
    url: "https://www.pbs.org/wgbh/frontline/",
    desc: "Careful, well-researched documentary journalism from outlets that are bad at pushing their best work. FRONTLINE, the BBC's long-form output, and peers who undersell themselves.",
    why: "Slow, serious journalism that the feed skips in favour of hot takes."
  },
  {
    name: "Podcast film channels",
    quadrant: "unseen-quality",
    url: "https://www.youtube.com/@DiaryofaCEO",
    desc: "The rising format: proper video production for long-form conversations. Many such channels make beautiful work that struggles to break out of the podcast niche.",
    why: "Excellent production on conversations longer than a soundbite."
  },
  {
    name: "Kurzgesagt",
    quadrant: "seen-quality",
    url: "https://www.youtube.com/@kurzgesagt",
    desc: "Explainer science at its finest — obsessive animation, honest research. Your algorithm has almost certainly shown you this one already, and for good reason.",
    why: "The rare case where quality and reach line up."
  },
  {
    name: "Vox",
    quadrant: "seen-quality",
    url: "https://www.youtube.com/@Vox",
    desc: "Well-crafted, essay-style video journalism. Big reach, and deservedly so — a good example of the Worth Your Feed corner.",
    why: "Tasteful work that figured out how to get seen."
  }
];
