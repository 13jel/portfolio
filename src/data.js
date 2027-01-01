// ============================================================
//  EDIT HERE.
// ============================================================

export const profile = {
  name: "Julia Lindström",
  title: "Fullstack Developer",
  tagline: "I build fast, reliable web apps end to end.",
  location: "Sundsvall, Sweden",
  email: "juliaelindstrom@outlook.com",
  photo: "/me.png",
  photoAlt: "Julia Lindström",
  // Remove any link you don't want — it just won't render.
  links: {
    github: "https://github.com/13jel",
    linkedin: "https://www.linkedin.com/in/juliaelindstrom",
    //website: "https://yourdomain.com",
  },
  bio: [
    "I'm a fullstack developer in the making, currently studying at Medieinstitutet. I'm drawn to the intersection of technical craft and human experience - writing code that doesn't just function, but feels intuitive and welcoming to everyone who uses it.",
    "Accessibility is at the heart of how I think about design and development. I believe that technology should be inclusive and empowering, and I strive to create digital experiences that are not only functional but also welcoming to all users. Whether it's through semantic HTML, thoughtful ARIA attributes, or ensuring keyboard navigability, I am committed to making the web a more accessible place for everyone.",
    "That same attention to detail carries into the visual side of what I build. From wireframes and design systems to hand-drawn pixel art and illustration, I like being part of a project from its first sketch to its last line of code, and I think that range makes me a better developer, not a distraction from being one. The icons, illustrations and patterns in my own projects are all drawn by me.",
  ],
};

// Each project gets a card. `live` is the Vercel/deployed URL recruiters click.
export const projects = [
  {
    name: "Mindra App",
    blurb: "Currently ongoing private project where I'm building a NPF friendly training app with pain tracking and AI analysis to recommend personalized exercises from day to day.",
    live: "https://mindra-app.vercel.app/today",
    repo: "https://github.com/13jel/mindra.app.git",
    stack: ["Next.js", "Supabase", "TypeScript", "CSS", "HTML"],
    featured: true,
  },
  {
    name: "13jel",
    blurb: "13jel - A Shopify store for my own hand-drawn seamless patterns, with a custom-built theme and a separate Node/Express app that handles license keys, secure digital delivery, batch editing and logging. Store password: loldow",
    live: "https://13jel.myshopify.com",
    repo: "https://github.com/13jel/13jel-theme",
    repoApp: "https://github.com/13jel/13jel-studio",
    stack: ["Shopify", "Liquid", "JavaScript", "Node.js", "Express", "Supabase", "Resend", "Vercel", "CSS", "HTML"],
    featured: true,
  },
  {
    name: "The Rooted Pages",
    blurb: "The Rooted Pages - An individually built fullstack e-commerce platform with admin panel, database-backed cart and orders, Google login for customers, and GitHub login for admins, who can create GitHub issues straight from the admin panel.",
    live: "https://the-rooted-pages.vercel.app/",
    repo: "https://github.com/13jel/trp-backend.git",
    stack: ["React", "Vite", "Express", "TypeScript", "Supabase", "Vercel", "Render", "CSS", "HTML"],
    featured: true,
  },
  {
    name: "Pizza Arcade",
    blurb: "Group project building a subscription-tiered pizza delivery arcade game, where I worked across the stack - from wireframes, hand-drawn icons and sprites, styleguide and CSS design tokens to building the scoreboard, profile pages, auth context and tier-gated access logic.",
    live: "https://game-monetization.vercel.app/",
    repo: "https://github.com/niloscar/game-monetization",
    stack: ["TypeScript", "CSS"],
    featured: true,
  },
  {
    name: "Contact List",
    blurb: "An individual school project: a contact list in vanilla JavaScript with search, favorites, inline editing and notes, all saved in local storage. I had fun with the details: dark and light mode, gradient avatars with a heart that changes color by initial, shimmering favorite stars, a shake when something is missing, and a test list generator full of silly notes.",
    live: "https://contactlist-beryl.vercel.app/",
    repo: "https://github.com/13jel/contact.list",
    stack: ["JavaScript", "CSS", "HTML"],
    featured: false, // featured projects show larger, at the top
  },
  {
    name: "Receptsamlingen",
    blurb: "Group project where we built a recipe collection app with React.",
    live: "https://receptsamlingen.vercel.app/",
    repo: "https://github.com/Harald-Wallin/Frameworks_GroupProj.git",
    stack: ["React", "JavaScript", "CSS", "HTML"],
    featured: false, // featured projects show larger, at the top
  },
  {
    name: "Meal Explorer",
    blurb: "An individual school project: browse meals from A to Z and open any of them for ingredients, instructions and a video link. Built in vanilla JavaScript on TheMealDB's open API, with clear loading and error messages and a responsive dark design.",
    live: "https://mealexplorer-one.vercel.app/",   // deployed link
    repo: "https://github.com/13jel/meal.explorer", // optional
    stack: ["JavaScript", "CSS", "HTML"],
    featured: false, // featured projects show larger, at the top
  },
  {
    name: "Sorken",
    blurb: "Group project where we built a game with JavaScript.",
    live: "https://sorken.vercel.app/",   // deployed link
    repo: "https://github.com/niloscar/Sorken", // optional
    stack: ["JavaScript", "CSS", "HTML"],
    featured: false, // featured projects show larger, at the top
  },
];
// Group your skills however you like. Add or remove categories freely.
export const skills = [
  { group: "Frontend", items: ["React", "Vite", "Next.js", "TypeScript", "Tailwind CSS", "Vue", "HTML5 Canvas API", "Shopify", "Liquid"] },
  { group: "Backend", items: ["Node.js", "Express", "TypeScript", "Python", "REST", "GraphQL", "PHP"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Supabase", "Row Level Security", "Redis", "Prisma", "Neon"] },
  { group: "Tooling", items: ["Git", "GitHub","Vercel", "Render", "CI/CD", "Postman", "VS Code", "Docker", "pgAdmin"] },
  { group: "Design & Illustration", items: ["Custom icons", "Hand-drawn illustrations", "Pixel art", "Sprite animations", "Seamless patterns", "UI design", "Wireframes", "Procreate", "Adobe"] },
  { group: "Process & Collaboration", items: ["Technical writing", "Agile", "Scrum", "Jira", "Code Review", "Cross-functional Collaboration"] },
];

// Newest first.
export const experience = [
  {
    role: "Studiestödsutredare",
    company: "Centrala Studiestödsnämnden, CSN",
    period: "2022 — Present",
    points: [
      "I work as a studiestödsutredare at CSN, where I handle applications for student financial aid. My role involves assessing applicants' eligibility based on their educational background and financial situation, ensuring compliance with regulations, and providing support to students throughout the application process. This position has honed my analytical skills and attention to detail, as well as my ability to communicate complex information clearly and empathetically.",
    ],
  },
  {
    role: "Arbetsförmedlare",
    company: "Arbetsförmedlingen",
    period: "2020 — 2022",
    points: [
      "I worked as an arbetsförmedlare at Arbetsförmedlingen, I provided guidance on career development. I conducted one-on-one consultations to understand clients' skills, experience, and job preferences. This role required strong interpersonal skills, the ability to navigate a complex job market, and a commitment to helping individuals achieve their career goals.",
    ],
  },
];

export const education = [
  {
    school: "Medieinstitutet",
    detail: "Fullstack Developer Program",
    period: "2025 — 2027",
  },
  {
    school: "Linköping University, LiU",
    detail: "Cyber Security – Fundamentals and Awareness",
    period: "Summer 2026",
  },  {
    school: "Linköping University, LiU",
    detail: "Elements of AI",
    period: "Summer 2025",
  },  {
    school: "Mid Sweden University, MIUN",
    detail: "Degree of Bachelor of Science with a major in Occupational Health Science",
    period: "2016 — 2019",
  },
];