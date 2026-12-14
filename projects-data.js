/* CLIENT PROJECTS: the "Projects" tab on the Work page is built from this file.
   Each { ... } block below is ONE client. Copy a whole block to add another client (keep the comma after it).

   client       name shown on the card and in the popup (or "Confidential client")
   tagline      one line on what you made for them
   industry     optional, year optional
   roles        your role words, e.g. "Direction", "Videography", "Post-Production", "Copywriting"
   highlights   up to 3 short chips shown on the card, e.g. "6 videos", "Brand film + reels", "+120% reach"
   cover        optional image file for the card (e.g. "client1-cover.jpg"). Leave "" to use a collage of the first 4 videos.
   videos       every video for this client, in the order you want. Paste a YouTube or Vimeo link in video.
                thumb: optional own image. format: "landscape" or "vertical" (for Shorts and reels).
   caseStudy    brief, delivered (bullet list), challenges ([challenge, how you tackled it]),
                results ([label, value] pairs) and quote. Anything you leave empty is simply not shown.
*/
const PROJECTS_INTRO = "Client work in full: every video from a project, with the story behind it.";

const CLIENT_PROJECTS = [

  {
    client: "Client 1",
    tagline: "One line on what you made for this client.",
    industry: "Industry",
    year: "2026",
    roles: ["Direction", "Videography", "Post-Production"],
    highlights: ["4 videos", "Brand film + reels", "Add a result"],
    cover: "",
    videos: [
      { title: "Example 1", video: "", thumb: "", format: "landscape" },
      { title: "Example 2", video: "", thumb: "", format: "landscape" },
      { title: "Example 3", video: "", thumb: "", format: "vertical" },
      { title: "Example 4", video: "", thumb: "", format: "vertical" }
    ],
    caseStudy: {
      brief: "What the client needed and who the videos were for.",
      delivered: ["Example 1", "Example 2", "Example 3", "Example 4"],
      challenges: [
        ["First challenge you faced.", "How you tackled it."],
        ["Second challenge you faced.", "How you tackled it."]
      ],
      results: [["Videos delivered", "4"], ["Result", "Add a real number"]],
      quote: { text: "A short line from the client about working with you.", by: "Name, role" }
    }
  },

  {
    client: "Client 2",
    tagline: "One line on what you made for this client.",
    industry: "Industry",
    year: "2026",
    roles: ["Post-Production"],
    highlights: ["3 videos", "Editing", "Add a result"],
    cover: "",
    videos: [
      { title: "Example 1", video: "", thumb: "", format: "landscape" },
      { title: "Example 2", video: "", thumb: "", format: "landscape" },
      { title: "Example 3", video: "", thumb: "", format: "landscape" }
    ],
    caseStudy: {
      brief: "What the client needed and who the videos were for.",
      delivered: ["Example 1", "Example 2", "Example 3"],
      challenges: [["Challenge you faced.", "How you tackled it."]],
      results: [],
      quote: { text: "", by: "" }
    }
  },

  {
    client: "Client 3",
    tagline: "One line on what you made for this client.",
    industry: "Industry",
    year: "2025",
    roles: ["Direction", "Copywriting"],
    highlights: ["2 videos", "Ad films"],
    cover: "",
    videos: [
      { title: "Example 1", video: "", thumb: "", format: "landscape" },
      { title: "Example 2", video: "", thumb: "", format: "landscape" }
    ],
    caseStudy: { brief: "", delivered: [], challenges: [], results: [], quote: { text: "", by: "" } }
  }

];
