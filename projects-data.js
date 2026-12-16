/* CLIENTS: the "Clients" tab on the Work page is built from this file.
   Each { ... } block below is ONE client. Copy a whole block to add another client (keep the comma after it).

   client       name shown on the card and in the popup
   playlist     the client's YouTube playlist link (Unlisted or Public, not Private).
                Videos you add to the playlist show up on the site by themselves.
   cover        optional image for the card, e.g. "studio-aria.jpg" (upload it to the repository).
                Leave "" to use the first video's thumbnail.
   tagline      one line on what you made for them (shown on the card)
   highlights   up to 3 short chips shown on the card
   industry, year, roles   quick facts shown in the popup
   caseStudy    brief, rolePlayed, results ([big number, what it means] pairs).
                Optional extras: delivered (list), challenges ([challenge, how you tackled it]), quote.
                Anything you leave empty is simply not shown.
*/

/* YouTube key: lets the site read each playlist and show its videos as small thumbnails under the player.
   Paste the key between the quotes. Without a key, the popup shows YouTube's own playlist player instead. */
const YOUTUBE_API_KEY = "";

const PROJECTS_INTRO = "Client work in full: every video from a project, with the story behind it.";

const CLIENT_PROJECTS = [

  {
    client: "Studio Aria",
    playlist: "https://www.youtube.com/playlist?list=PLE2LUgJLPXfo",
    cover: "",
    tagline: "Launch films, micro reels and event animations for a luxury brand.",
    highlights: ["Luxury launch", "10K+ views", "0 → 10K followers"],
    industry: "Luxury brand",
    year: "2026–27",
    roles: ["Post-Production"],
    caseStudy: {
      brief: "A luxury brand was three weeks away from launch. All of its marketing and positioning, through digital and influencer marketing, had to happen within those three weeks. The goal was not only to build hype and grab the audience's attention, but to keep that attention after the launch as well.",
      rolePlayed: "The brand's positioning was luxury. I had to understand the founder's vision and align my edits with it and with the brand's. I edited videos and micro reels, and made animations for the pre-launch event, the launch events and the period after launch. Every edit had to carry the brand's luxury image while staying minimal and chic.",
      results: [
        ["10K+", "views on the reels in 3 weeks so far"],
        ["0 → 10K", "Instagram followers, grown organically"]
      ]
    }
  },

  {
    client: "Sujay Jain",
    playlist: "https://www.youtube.com/playlist?list=PLWV7KmvyGZ8k",
    cover: "",
    tagline: "Reels, music videos and an entire content library for a young musician.",
    highlights: ["Music content", "10K+ views", "1K → 10K followers"],
    industry: "Music",
    year: "2026–27",
    roles: ["Social Media Management", "Post-Production", "Videography"],
    caseStudy: {
      brief: "A talented young musician who wants to show his art to the world the way it deserves to be seen. That meant new, innovative reels and short-form content with no existing format or blueprint, building IPs from scratch, alongside long-form content such as full-length music videos.",
      rolePlayed: "I manage and make his entire content library: brainstorming ideas for new IPs and content types, shooting and editing the reels and other content, and planning the posting schedule and the marketing.",
      results: [
        ["10K+", "views on the reels in 2 weeks so far"],
        ["1K → 10K", "Instagram followers, grown organically"]
      ]
    }
  }

];
