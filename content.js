/*
  ============================================================
  EDIT THIS FILE TO CHANGE THE WEBSITE'S TEXT.
  ============================================================
  How to edit:
    1. Open this file in any text editor (TextEdit, Notepad, VS Code).
    2. Change the words between the quotation marks "like this".
    3. Save, then refresh index.html in your browser.

  Rules that keep the site from breaking:
    - Keep every quotation mark, comma, bracket and brace.
    - If your text contains a double quote ("), write it as \"
      (apostrophes like don't and I'm are fine as they are).
    - To add an item to a list, copy a whole { ... }, line,
      including its trailing comma, and paste it below.
    - If the page goes blank after an edit, a comma or quote
      is missing near the last thing you changed.

  Photos:
    - Put photo files in a folder called "images" next to index.html.
    - Then write the file name where it says image or photo,
      e.g. "images/praxis.jpg". Leave "" for no photo.
    - JPG or PNG, under about 500 KB each, keeps the site fast.
  ============================================================
*/

window.SITE = {

  /* ---------- Top of the page ---------- */
  name: "James Moon",
  initials: "JM",                       // shown top left
  lead: "i make",                       // the words before the flipping box
  words: ["arguments", "poems", "companies", "teams", "scenes"],  // the flipping words
  bio: [
    "sophomore at phillips exeter. i hold a tournament of champions bid in lincoln-douglas and have ranked as high as #5 in the world. when i'm not competing, i coach the middle school team that won stanford and harvard, write poems that earned a national scholastic medal, and originated two roles in a john cariani premiere."
  ],
  details: ["exeter, NH", "class of 2029"],   // the small grey line under the bio
  resume: "James Moon---Résumé.pdf",           // file name of the résumé; "" hides the link
  photo: "images/me.jpg",                            // small round photo beside the name, e.g. "images/james.jpg"
  blackAndWhite: false,                  // true shows every photo in black and white to match the site

  /* ---------- Ventures (click to expand) ---------- */
  ventures: [
    {
      name: "PRAXIS.",
      line: "private debate coaching, built and run solo.",
      year: "2025–now",
      role: "founder",
      result: "coached MS champions at stanford and harvard",
      text: [
        "i started PRAXIS. in june 2025 to teach what i wish someone had taught me: how an argument works before the speed and the jargon.",
        "i handle all of it, from finding students to writing every lesson. my middle school public forum team won the stanford and harvard middle school divisions, then reached the final round of the middle school tournament of champions."
      ],
      image: "",                             // photo shown when this venture is opened
      url: ""                                // a website link, or "" for none
    },
    {
      name: "NOVA",
      line: "a free online lincoln-douglas camp, taught by nationally competitive debaters.",
      year: "2026",
      role: "head of curriculum",
      result: "50 hours taught live",
      text: [
        "good debate camps cost thousands of dollars. NOVA costs nothing, and its instructors are picked for their competitive records.",
        "for summer 2026 i ran the curriculum, wrote the 30-hour advanced track, and taught 50 hours live across two week-long sessions."
      ],
      image: "",
      url: ""
    },
  ],

  /* ---------- Experience ---------- */
  experience: [   // most impressive first; image: a photo that previews on hover
    { title: "president", org: "daniel webster debate society", years: "2026–now", note: "running the oldest high school debate society in the country.", image: "" },
    { title: "president", org: "EXTEND", years: "2026–now", note: "implementing exeter's harkness method in schools that haven't tried it.", image: "" },
    { title: "actor", org: "exeter theater and film", years: "2025–now", note: "originated MARTY and DEREK in the first production of john cariani's darker the night, brighter the stars, after workshopping the script with him over zoom; my name is in its acknowledgments. back as TEDDY this winter. also LEO, the lead in the short film extraordinary, and MURDERER 1 in macbeth.", image: "images/macbeth.jpg" },
    { title: "lecturer", org: "asian american footsteps conference", years: "2026", note: "taught a 90-minute seminar at the winsor school on techno-orientalism, dissecting how the cyberpunk genre black-boxes east asia.", image: "" },
  ],

  /* ---------- Recognition ---------- */
  recognition: [   // most impressive first
    { title: "tournament of champions bid", org: "loyola invitational; quarterfinalist and 7th speaker of 129", years: "2026" },
    { title: "1st speaker of 231", org: "national speech & debate season opener; beat top-ranked debaters in prelims", years: "2026" },
    { title: "2nd speaker of 175", org: "TOC digital speech & debate series #1; went undefeated in prelims", years: "2025" },
    { title: "national poetry medalist", org: "scholastic art & writing awards, with two gold keys and two silver keys", years: "2026" },
    { title: "sibley poetry prize runner-up", org: "phillips exeter's poetry portfolio prize; the only freshman to place", years: "2026" },
    { title: "WSCAH finalist", org: "one of 7 finalists; invited to read at WSCAH's rocks the block", years: "2026" },
  ],

  /* ---------- Writing ---------- */
  substack: {
    name: "ipse dixit",
    url: "https://dukxz.substack.com",       // no slash at the end
    blurb: "usually about debate. fine, sometimes not."
  },
  posts: [   // newest first
    { title: "the plight of independent debaters", dek: "please sir, i want some more tournaments", date: "nov 2026", url: "https://dukxz.substack.com/p/the-plight-of-independent-debaters" },
    { title: "on defaulting", dek: "intervention... before the 1AC?", date: "aug 2026", url: "https://dukxz.substack.com/p/on-defaulting" },
  ],

  /* ---------- Contact ---------- */
  emailUser: "jhmoon",          // the part before the @
  emailDomain: "exeter.edu",    // the part after the @ (split so spam bots can't read it)
  contactHeading: "say hey!",
  contactNote: "coaching, writing, collaborations, or a good argument.",
  links: [
    { label: "substack", url: "https://dukxz.substack.com/" },
    { label: "youtube", url: "https://www.youtube.com/@PhillipsExeterJM" },
  ],
};
