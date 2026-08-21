// Underrated Media, source data
//
// QUADRANT: 'unseen-quality' | 'seen-quality' | 'unseen-slop' | 'seen-slop'
//
// HOW THE SPLIT WORKS (important for future agents):
// - A source with a specific piece of content renders as a TWO-column split:
//       [ piece of content ] [ their channel ]
// - A source WITHOUT a specific piece renders the channel FULL-WIDTH across
//   the whole panel (no empty content slot). So the split only shows when
//   both halves exist.
//
// Fields:
//   name          required
//   quadrant      required
//   channelUrl    required
//   channelAvatar optional, pull a 900px URL from the channel's page
//   content       optional { title, url }. Omit/null to show channel full-width.
//                 The video thumbnail auto-derives from the URL.
//   comment       optional, short editorial note shown in quotes, muted gray.
//                 Only add a comment where it genuinely helps.
//
// To add a specific piece later: fill `content` and the layout splits
// automatically. No other code changes needed.
//
// NOTE for agents: never use em dashes (character U+2014) in any file.

const SOURCES = [
  {
    name: "Santa Fe Institute",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@SFIScience/videos",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/AIdro_mBc8pGJSj-cDEregnR1JQ4hMGQMbQDagkTt1VxQxENz1Q=s900-c-k-c0x00ffffff-no-rj",
    comment: "research institution committed to interdisciplinary research",
    content: null
  },
  {
    name: "St. John's College",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@stjohnscollege/videos",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/AIdro_nVGE-OtdZb5XBrjCAhb_xG-cj2hS62RkNHx1229G_s6yY=s900-c-k-c0x00ffffff-no-rj",
    comment: "university who's core focus is reading the great books",
    content: null
  },
  {
    name: "Interintellect",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@interintellect",
    channelAvatar: "https://yt3.googleusercontent.com/V5kzWh0a5c5u6JqSjGuPy1V-f_5y5QpIffNxOHa0ksGFUU-4a6W6ICpstED6RA1DaA6wXT37yQ=s900-c-k-c0x00ffffff-no-rj",
    content: {
      title: "Kevin Kelly: The Art of Living",
      url: "https://youtu.be/pPa2tYDjoXc"
    }
  },
  {
    name: "Mercatus Center",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@MercatusCenter",
    channelAvatar: "https://yt3.googleusercontent.com/5YBtwQbxFquOufNMzt0_TeuUaV8pLuZdyrIEKxX0-oS1ENotDbYCXJanVmL0eUAtlG5dz9s4Vg=s900-c-k-c0x00ffffff-no-rj",
    content: {
      title: "Paul Graham on Ambition, Art, and Evaluating Talent",
      url: "https://www.youtube.com/watch?v=cma-CXWT1F8"
    }
  },
  {
    name: "Main Characters",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@maincharacters",
    channelAvatar: "https://yt3.googleusercontent.com/GneFfnv-UVkSZh7YgmxBAWhhunAFSLv5dBItR0ddIhduWZXpheYKTCTU4VDNra2hxpqRBza3rqM=s900-c-k-c0x00ffffff-no-rj",
    content: {
      title: "Interview with Paul Rosolie in the Amazon",
      url: "https://youtu.be/S4JOkjfbwew"
    }
  },
  {
    name: "BBC Travel Show",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@BBCTravelShow",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/AIdro_nHTasrVMaal2MMacvK2Jq74X6va67IHrhXMifUF9u-y7w=s900-c-k-c0x00ffffff-no-rj",
    content: null
  },
  {
    name: "Axios",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@axios",
    channelAvatar: "https://yt3.googleusercontent.com/ytc/AIdro_mEiSBOHT3zUGET-fXEAILCjadkWuffrvrqo9oSfcPO-ss=s900-c-k-c0x00ffffff-no-rj",
    content: {
      title: "Chamath Palihapitiya on AI, Facebook, and Trump",
      url: "https://youtu.be/qLY04q3L4hA"
    }
  },
  {
    name: "Stanford eCorner",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@eCorner",
    channelAvatar: "https://yt3.googleusercontent.com/FrI08KCkMoaluAWywjkFSsvH-OHkgIddunJo5sqMppgBDmWpgkRtELsWb0kqe1lUVwOahYaBTQ=s900-c-k-c0x00ffffff-no-rj",
    content: null
  },
  {
    name: "Plain English",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@PlainEnglishwithDerekThompson",
    channelAvatar: "https://yt3.googleusercontent.com/BmzsQKXazYQNyCNyHBm6lEKVsUnSbOoKJGdifB0Fm2DggEkMsuJ1C0f0WFA8XE1OcnPkK2tm1w=s900-c-k-c0x00ffffff-no-rj",
    comment: "Better source than legacy media while sharing the legacy media perspective",
    content: {
      title: "The End of Reading Is Here",
      url: "https://youtu.be/YFWG2ryh35Q"
    }
  },
  {
    name: "Real Stories",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/@RealStories",
    channelAvatar: "https://yt3.googleusercontent.com/XVsObJGPeyedzNW9FNh5p1nbbxSVy9sjD5nrRnClicpVAAzIqWl0YaQY3QkIi32hOm3zccFXTQ=s900-c-k-c0x00ffffff-no-rj",
    comment: "they periodically post and delete louis theroux documentaries so it's worth subscribing to so youtube will push it to you when they post it",
    content: null
  },
  {
    name: "Giulio Gallarotti",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/channel/UCr9GLeuGEPsIBGqdvGB4YkQ",
    channelAvatar: "https://yt3.googleusercontent.com/i9mZqIVV3hSlRVOXTCXtvFv3xaHe47Q-xiD8vOSvYFAEOnVX4U489tKJFGjz8FD0VwfQmV7Xq1k=s900-c-k-c0x00ffffff-no-rj",
    comment: "hilarious dude goes to a country that most people don't and professionally documents it",
    content: {
      title: "Places You Can Go - Afghanistan - FULL",
      url: "https://youtu.be/5_KXfZwAgbo"
    }
  },
  {
    name: "JustAdamCurtis",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/channel/UCa1LiBedgAciIiHqBAWEo7Q",
    channelAvatar: "https://yt3.ggpht.com/ytc/AIdro_mwJxqZg6XSP9YeM45jKjTP1F-Ks-QxI8GVJtRYGjriKtc=s900-c-k-c0x00ffffff-no-rj",
    comment: "amazing documentary on the history of advertising/propaganda",
    content: {
      title: "The Century of the Self - Part 1: \u0022Happiness Machines\u0022",
      url: "https://youtu.be/DnPmg0R1M04"
    }
  },
  {
    name: "The Legend of Tim Dillon",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/channel/UCFspWMJKbz8a9Xc3LJDAceA",
    channelAvatar: "https://yt3.googleusercontent.com/QOjdcJY9A_bG8FO61bEOVrKd945yfp6mrIDwkZGVb9H9rqc4St4El_IDIouajywT2Lxj1jvvw1s=s900-c-k-c0x00ffffff-no-rj",
    comment: "hilarious and unexpected at every turn",
    content: {
      title: "Tim Dillon UBER story is the best",
      url: "https://youtu.be/44L6MlxtKXM"
    }
  },
  {
    name: "Dualistic Unity",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/channel/UC6XUZC8l-svcvzl07JaFx-Q",
    channelAvatar: "https://yt3.googleusercontent.com/9VjUzQgzd5PVu8v_VMEXrRPixeIari-hqVLHR3w6vyxH7YzIvp4wHvZGWd7DTZzBHlMr8Qi3odU=s900-c-k-c0x00ffffff-no-rj",
    comment: "unlisted video, you won't find this in the algorithm",
    content: {
      title: "I ate 6 weed edibles and ran 13 miles through NYC",
      url: "https://youtu.be/0ybKdhDImOE"
    }
  },
  {
    name: "Wait But Why",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/channel/UCO7b5EvPM9UJLDaO_OXCQrg",
    channelAvatar: "https://yt3.ggpht.com/ytc/AIdro_l1HAHFGmn11anYWKigcJppKVixxnKbSaAEpuas1rkdEg=s900-c-k-c0x00ffffff-no-rj",
    comment: "wait but why writer tim urban gets into absurd situations in a place people don't usually go",
    content: {
      title: "Tim Wears a Bear Suit in Moscow (Wait But Why in Russia)",
      url: "https://youtu.be/WIF4NE0ZsDI"
    }
  },
  {
    name: "Fleming Yachts",
    quadrant: "unseen-quality",
    channelUrl: "https://www.youtube.com/channel/UCGKyS8Tfwc9AwEos6VSWgIg",
    channelAvatar: "https://yt3.ggpht.com/ytc/AIdro_mk4ywurzPbHFaU7GgA0qSmPw2Z8EmcTIkfEHZ3U1FK9A=s900-c-k-c0x00ffffff-no-rj",
    comment: "20-somethings go across africa in a beat up vehicle while it's transitioning from being colonized to free",
    content: {
      title: "Crossing Africa and the Sahara by Truck",
      url: "https://youtu.be/PtG6niRiRXk"
    }
  }
];
