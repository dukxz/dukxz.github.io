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
  ============================================================
*/

window.SITE = {

  /* ---------- Top of the page ---------- */
  name: "James Moon",
  initials: "JM",                       // shown top left
  lead: "I make",                       // the words before the flipping box
  words: ["arguments", "poems", "companies", "essays", "scenes"],  // the flipping words
  bio: [
    "I'm a sophomore at Phillips Exeter. I reached as high as global #5 in Lincoln-Douglas debate."
  ],
  details: ["Exeter, NH", "class of 2029"],   // the small grey line under the bio
  resume: "James Moon---Résumé.pdf",           // file name of the résumé; "" hides the link

  /* ---------- Ventures (click to expand) ---------- */
  ventures: [
    {
      name: "PRAXIS",
      line: "Private coaching in argument and debate.",
      year: "2025–",
      role: "Founder",
      result: "Coached Stanford and Harvard MS champions",
      text: [
        "I started PRAXIS in June 2025 to teach what I wish someone had taught me early.",
        "I run all of it myself. The middle school Public Forum team I coach won both the Stanford and Harvard middle school divisions."
      ],
      url: ""                                // a website link, or "" for none
    },
    {
      name: "NOVA Debate Camp",
      line: "A free online Lincoln-Douglas camp, run by debaters.",
      year: "2026",
      role: "Head of Curriculum",
      result: "50 hours taught live",
      text: [
        "NOVA costs nothing, and its instructors are picked for their competitive records.",
        "I led the curriculum for Summer 2026, wrote about 30 hours of material, and taught 50 hours myself across two week-long sessions."
      ],
      url: ""
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    { title: "President", org: "Daniel Webster Debate Society", years: "2026–", note: "Leading the oldest high school debate society in the country." },
    { title: "President", org: "EXTEND", years: "2026–", note: "Taking the Harkness method to other schools." },
    { title: "Correspondent", org: "The Pendulum & The Asian Magazine", years: "2026–", note: "Writing for two campus publications." },
    { title: "Lab Leader", org: "Outreach Debate", years: "2026", note: "Volunteer instructor at a free summer debate camp." },
    { title: "Lecturer", org: "Asian American Footsteps Conference", years: "2026", note: "A 90-minute seminar at the Winsor School on Techno-Orientalism." },
    { title: "Actor", org: "DRAMAT, Exeter theater", years: "2025–", note: "MARTY and DEREK in the first-ever production of John Cariani's Darker the Night, Brighter the Stars, after workshopping the script with him; back as TEDDY in this winter's production. Also LEO, the lead in the short film Extraordinary, and Murderer 1 in Macbeth." },
    { title: "Volunteer", org: "Myanmar Humanitarian Fundraising Street Fair", years: "2026", note: "About 20 hours helping a fundraiser that raised $35,217." },
  ],

  /* ---------- Recognition ---------- */
  recognition: [
    { title: "1st Speaker of 231", org: "National Speech & Debate Season Opener, Varsity LD", years: "Sep 2026" },
    { title: "Quarterfinalist, 7th Speaker", org: "Loyola Invitational, Varsity LD", years: "2026" },
    { title: "Octafinalist, 7th Speaker", org: "Columbia University Invitational, Varsity LD", years: "2026" },
    { title: "Semifinalist", org: "Harrison Round Robin, 12 invited debaters", years: "2026" },
    { title: "Sibley Poetry Prize, 2nd Place", org: "Phillips Exeter, the only freshman to place", years: "Jun 2026" },
    { title: "National Silver Medal", org: "Scholastic Art & Writing Awards, plus two Gold Keys and two Silver Keys", years: "2026" },
    { title: "Finalist, Writing Against Hunger", org: "One of 7; invited as a reader to WSCAH's Rocks the Block", years: "Apr 2026" },
    { title: "UNSILENCED", org: "Two original poems, on memory loss and pandemic-era hunger", years: "Jan 2026" },
  ],

  /* ---------- Writing ---------- */
  substack: {
    name: "ipse dixit",
    url: "https://dukxz.substack.com",       // no slash at the end
    blurb: "usually about debate. okay, sometimes."
  },
  posts: [   // newest first
    { title: "The Plight of Independent Debaters", dek: "please sir, i want some more tournaments", date: "Nov 2026", url: "https://dukxz.substack.com/p/the-plight-of-independent-debaters" },
    { title: "On Defaulting", dek: "intervention... before the 1AC?", date: "Aug 2026", url: "https://dukxz.substack.com/p/on-defaulting" },
  ],

  /* ---------- Contact ---------- */
  emailUser: "jhmoon",          // the part before the @
  emailDomain: "exeter.edu",    // the part after the @ (split so spam bots can't read it)
  contactHeading: "say hey!",
  contactNote: "coaching, writing, etc.",
  links: [
    { label: "Substack", url: "https://dukxz.substack.com/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/james-moon-resume/" },
  ],
};
