/* =====================================================================
   CONTENT · every word on the site lives in this file.

   HOW TO EDIT SAFELY
   - Text sits between backticks: `like this`. Apostrophes ( ' ) and
     quotes ( " ) are both fine inside, so type naturally.
   - Don't type a backtick ( ` ) inside text, or a dollar sign
     followed by a curly brace.
   - Keep the commas between items, and the brackets around lists.
   - In a description, a blank line starts a new paragraph.

   PROJECT FIELDS (each { ... } in P below is one case study)
   slug         the project's address (#project-one) and its image folder
                (images/project-one/). Change it only if you rename the folder too.
   title        name shown on the card and the project page
   cat          `work` or `lab` (lab shows under "field studies")
   subtitle     one small grey line under the title, in place of credits
   credits      the team list: [`left side`, `right side`] per line
   description  the paragraph beside the title
   live         a link under the paragraph; liveText changes its wording
   ratio        the card's shape on the homepage, e.g. `4/5`, `1/1`
   media        the blocks under the hero, top to bottom (see LAYOUTS)
   layout       a ready-made block list from LAYOUTS (0, 1 or 2) if no media
   motif, pal, pal2   placeholder art only (shows when an image is missing)

   IMAGES: each slot loads images/<slug>/<file name>. Replace a picture by
   uploading a new file with the same name. Any .jpg slot can also loop a
   video: put an .mp4 with the same name next to it.
   ===================================================================== */

/* The sidebar, footer and More Info page */
const SITE = {
  name: `Michael Chan`,
  intro: `I’m currently the Design Director at Hightouch, where I help bring our story to life through a deep love for craft and attention to detail. Based in Petaluma, CA.`,
  email: `hellomichaelchan@gmail.com`,
  linkedin: `https://www.linkedin.com/in/michael-chan-10431a5/`,
  year: `2026`,
  about: `I’m a design leader, sheep farmer, cactus grower, and mid-century furniture enthusiast. I love uncovering the stories behind brands, objects, and ideas. To me, great design starts with purpose and comes to life through a good story. And who doesn’t love a good story?`,
  placesTitle: `where i've been`,
  partnersTitle: `studio partners`
};

/* More Info page lists */
const PLACES = [`Hightouch`, `ThoughtSpot`, `Grey`, `Venables Bell and Partners`];
const PARTNERS = [`Athletics`, `Colors And The Kids`, `Oddfellows`, `Please Call Me Champ Studio`];

/* Used when a project has no description or credits of its own */
const TXT = {
  description: `Two or three sentences on the brief: who it was for, what needed to change, and what made it hard. Then how you cracked it: the idea that unlocked the work, where it came from, and how it carried through every piece, from first sketch to final frame.`
};
const CREDITS = [
  [`Creative direction`, `Name Surname`],
  [`Design`, `Michael Chan`],
  [`Motion`, `Michael Chan`],
  [`Production`, `Studio name`]
];

/* The case studies, in homepage order */
const P = [
  {
    slug: `project-one`,
    title: `Hightouch Rebrand`,
    cat: `work`,
    credits: [
      [`My role`, `Design Director`],
      [`Bryan Harvey`, `Creative Director`],
      [`Kim Pham`, `Design Lead`],
      [`Jess Dollano`, `Web Design Lead`],
      [`Claire Allison`, `Senior Designer`],
      [`Josh Baron`, `Motion Designer`],
      [`Agency Partner`, `Athletics Studio`]
    ],
    description: `A rebrand for Hightouch as the company grew from a data tool into an end-to-end marketing platform. The new identity had to speak to two audiences: marketers looking for results, and creatives who care about craft. Built around the idea You, Amplified, it pairs a clear, confident foundation with an expressive graphic system flexible enough for every surface. The result is a brand that feels as strategic as it is creative.`,
    live: `https://hightouch.com/`,
    liveText: `Check out the homepage`,
    ratio: `4/5`,
    layout: 0,
    media: [[`image`, `16/9`, `symbols.jpg`], [`video`, `16/9`], [`image`, `16/9`], [`pair`, `4/5`], [`gallery`, `4/3`, 3], [`image`, `16/9`]],
    motif: `petals`,
    pal: [`#b9872f`, `#16120d`, `#f0e2c0`],
    pal2: [`#f0e2c0`, `#16120d`, `#b9872f`]
  },
  {
    slug: `project-two`,
    title: `Reframe`,
    cat: `work`,
    credits: [
      [`My role`, `Design Director`],
      [`Kim Pham`, `Design Lead`],
      [`Jess Dollano`, `Web Design Lead`],
      [`Storey Pearson`, `Designer`],
      [`Motion`, `Colors And The Kids`]
    ],
    description: `Reframe is a one-day event series for marketing leaders who are done speculating about AI and want to see what’s actually working. No theory, just real workflows and playbooks from teams shipping AI that’s redefining their marketing.`,
    ratio: `16/10`,
    media: [[`image`, `16/9`], [`pair`, `1/1`], [`gallery`, `3/2`, 4], [`image`, `16/9`]],
    motif: `dashes`,
    pal: [`#e1573a`, `#f6ebdc`, `#1d1a19`],
    pal2: [`#f6ebdc`, `#e1573a`, `#1d1a19`]
  },
  {
    slug: `project-three`,
    title: `Fleece Alphabet`,
    cat: `lab`,
    subtitle: `field studies / 01`,
    description: `Time and space are recurring themes in my personal work. This project explores the idea of bringing typography to life through the sheep we raise on our farm. It pairs the familiar structure of the alphabet with living fleece that grows and changes over time, turning each letter into an organic, ever evolving form.`,
    live: `https://fleece-alphabets-ecru.vercel.app/`,
    ratio: `1/1`,
    media: [[`gallery`, `4/3`, 4]],
    motif: `rings`,
    pal: [`#1f3fd6`, `#a9e6ff`, `#f1f0ec`],
    pal2: [`#a9e6ff`, `#1f3fd6`, `#10237f`]
  },
  {
    slug: `project-four`,
    title: `The Cover Club`,
    cat: `work`,
    subtitle: `Team offsite 2026`,
    description: `In the winter of 2026, we brought the design team together in Portland for an offsite built around inspiration, exploration, and shared experiences. One of the stops was Powell’s City of Books, where I created a custom app that invited everyone to find, capture, and share their favorite book covers in real time.

The result was a growing collection of covers spanning everything from cookbooks to fiction, bringing together different tastes, visual references, and perspectives from across the team.`,
    ratio: `3/4`,
    media: [[`pair`, `4/5`]],
    motif: `waves`,
    pal: [`#2e5b3a`, `#cfe8a9`, `#f2c94c`],
    pal2: [`#cfe8a9`, `#2e5b3a`, `#f2c94c`]
  },
  {
    slug: `project-five`,
    title: `Observations`,
    cat: `lab`,
    subtitle: `field studies / 02`,
    description: `Growing slow-growing cacti is an exercise in patience and observation. Change happens gradually, and success often comes down to noticing the smallest signs of trouble before they become bigger problems.

Over time, my growing routine evolved into something of an obsession: inspecting every surface, searching for the earliest signs of pests, and intervening before they could take hold. What began as the quiet practice of growing cacti became a daily ritual of observation, detection, and elimination.`,
    live: `https://greenhouse-mocha.vercel.app/`,
    ratio: `5/4`,
    media: [[`pair`, `1/1`, [`image-2.jpg`, `image-3.jpg`]]],
    motif: `halftone`,
    pal: [`#ecb6c4`, `#2a1620`, `#e1573a`],
    pal2: [`#6a2840`, `#ecb6c4`, `#f2c94c`]
  },
  {
    slug: `project-six`,
    title: `AMP Product Video`,
    cat: `work`,
    credits: [
      [`My role`, `Design Director`],
      [`Bryan Harvey`, `Creative Director`],
      [`Josh Baron`, `Motion Designer`],
      [`Agency Partner`, `Novra`]
    ],
    description: `A product feature video for Hightouch’s Agentic Marketing Platform (AMP). We took a focused, approachable visual approach to make the story of a targeted vertical easy to understand. Alongside the video, we developed motion principles within our AI tools to create a consistent, repeatable motion language across future content.`,
    ratio: `1/1`,
    layout: 2,
    media: [[`gallery`, `1/1`, 3]],
    motif: `bars`,
    pal: [`#ebe2cf`, `#1b1b1b`, `#1f3fd6`],
    pal2: [`#1f3fd6`, `#ebe2cf`, `#e1573a`]
  },
  {
    slug: `project-seven`,
    title: `Haywire`,
    cat: `lab`,
    subtitle: `field studies / 03`,
    description: `Inspired by the early days of winter, when the grass hasn't quite returned and we're still supplementing our flock's diet with fresh hay. It's also the time of year when we're keeping a close eye on the fence line, making sure there aren't any weak spots predators could take advantage of.

The result is HAYWIRE, a playful arcade game where you guide a sheep through the pasture, collecting delicious flakes of hay while dodging wolves and coyotes. Keep the flock safe, watch out for predators, and see how long you can survive.`,
    live: `https://haywire-sable.vercel.app/`,
    liveText: `Play the game`,
    ratio: `4/3`,
    media: [[`pair`, `4/5`, [`image-2.jpg`, `image-3.jpg`]]],
    motif: `arcs`,
    pal: [`#0f3a3e`, `#d2e872`, `#ecb6c4`],
    pal2: [`#d2e872`, `#0f3a3e`, `#ecb6c4`]
  },
  {
    slug: `project-eight`,
    title: `Beyond 2022`,
    cat: `work`,
    credits: [
      [`My role`, `Creative Lead`],
      [`Senior Designer`, `Susannah Franklin`],
      [`Agency Partners`, `Leftchannel, Red Rider Creative`]
    ],
    description: `Beyond is ThoughtSpot’s annual user conference. It is the biggest marketing event for the company with thousands of customers, prospects, and partners in attendance. The 2022 event took place over the course of three days at Wynn, Las Vegas.

As the creative lead, I worked with the CMO and SVP of corporate marketing to define the theme and vision for the event. I led a team of designers, freelancers, design agencies, and production companies to create and produce all design deliverables for the conference.`,
    ratio: `1/1`,
    media: [[`image`, `16/9`], [`image`, `16/9`], [`image`, `16/9`], [`image`, `16/9`], [`image`, `16/9`], [`image`, `16/9`], [`image`, `16/9`], [`image`, `16/9`], [`image`, `16/9`]],
    motif: `rings`,
    pal: [`#2b3a67`, `#efe8dc`, `#b22425`],
    pal2: [`#efe8dc`, `#2b3a67`, `#b22425`]
  },
  {
    slug: `project-nine`,
    title: `The Great Sheep Escape`,
    cat: `lab`,
    subtitle: `field studies / 04`,
    description: `The Great Sheep Escape is a game inspired by the arcade cabinets in the little gift shops my grandma used to take me to after school.

Few things on the farm fill me with more dread than backing up a livestock trailer. Getting it lined up can take a dozen tries, all while keeping the sheep from making a break for it, so it felt like the perfect premise for a game. Each level challenges you to back the trailer up to the pen before the sheep run wild.`,
    live: `https://great-sheep-escape.vercel.app/`,
    liveText: `Play the game`,
    ratio: `4/3`,
    media: [[`video`, `16/9`]],
    motif: `dashes`,
    pal: [`#6e4a2e`, `#f2ead8`, `#8fa7c4`],
    pal2: [`#f2ead8`, `#6e4a2e`, `#8fa7c4`]
  }
];

/* Ready-made block lists. Block types: video, image, pair, gallery.
   [`image`, `16/9`]           one image, 16:9
   [`pair`, `4/5`]             two images side by side
   [`gallery`, `4/3`, 4]       a 4-slide carousel (slide-1.jpg ... slide-4.jpg)
   [`video`, `16/9`]           video.mp4
   A third value can name the files: [`image`, `16/9`, `symbols.jpg`] */
const LAYOUTS = [
  [[`video`, `16/9`], [`image`, `16/9`], [`pair`, `4/5`], [`gallery`, `4/3`], [`image`, `21/9`]],
  [[`image`, `16/9`], [`pair`, `1/1`], [`video`, `16/9`], [`gallery`, `3/2`], [`image`, `16/9`]],
  [[`gallery`, `4/3`], [`image`, `21/9`], [`video`, `16/9`], [`pair`, `3/4`], [`image`, `16/9`]]
];
