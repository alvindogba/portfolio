// ============================================================
//  EDIT THIS FILE TO UPDATE YOUR SITE.
//  You should never need to touch the components to change text.
//  Replace the placeholder email/links and the image files in
//  /public/images with your own high-quality images.
// ============================================================

export const profile = {
  name: "Alvin Dogba Junior",
  role: "Full-stack engineer",
  // The small line under the hero buttons: your role, base and availability.
  tagline: "Full-stack engineer in Monrovia, open to remote work",
  // Your one-line thesis. This is the most important sentence on the site.
  thesis:
    "I build the systems governments and schools run on — two years, real platforms in production, teams led.",
  email: "alvindr2000@gmail.com",
  links: {
    github: "https://github.com/alvindogba", // <-- replace
    linkedin: "https://linkedin.com/in/alvin-dogba-junior", // <-- replace
    resume: "/Alvin_Dogba_Junior_Resume.pdf", // drop your PDF in /public
  },
  // The large hero image. Put your file in /public/images and update the name.
  heroImage: "/images/profile_image.png",
};

export const about = {
  // Two or three short paragraphs. Tell the self-taught -> team-lead story head on.
  paragraphs: [
    "I'm a full-stack developer at Walamen LLC, where over the last two years I've shipped production web and mobile systems across government, education, and transportation.",
    "I don't have a computer-science degree — I have systems in production. I taught myself to build, then earned the trust to lead: today I run small engineering teams and own projects end to end, from API architecture and database design to containerized deployment.",
    "The work I care about is the kind people actually depend on. A school's records. A county's reporting. Software that has to be right because real institutions run on it.",
  ],
};

export const projects = [
  {
    id: "nemis",
    title: "Nemis",
    // One factual line under the title: what it is and its scale.
    index: "National education infrastructure across 15 counties and 80+ districts",
    kind: "Government platform",
    role: "Lead developer",
    summary:
      "A nationwide education management platform that digitizes records across Liberia's county and district education offices, with role-based access for officials at every level of the system.",
    // Verify and refine these before publishing.
    metrics: [
      ["County offices", "15"],
      ["District offices", "80+"],
      ["Teachers", "100+"],
      ["Guardians", "5,000+"],
    ],
    stack: ["NestJS", "Node.js", "PostgreSQL", "Next.js", "Docker"],
    image: "/images/nemis.png",
    link: "https://portal.conneh.com", // optional live URL
  },
  {
    id: "karnue",
    title: "Karnue",
    index: "Cross-platform ride-sharing for Android and iOS, pre-launch",
    kind: "Mobile app",
    role: "Lead developer · team of 3",
    summary:
      "A ride-sharing application built with React Native for both Android and iOS. I lead the team and own technical direction and core feature development ahead of public launch.",
    metrics: [],
    stack: ["React Native", "Node.js", "NestJS", "PostgreSQL"],
    image: "/images/karnue.png",
    link: "https://karnue-admin.onrender.com",
  },
  {
    id: "zongea",
    title: "Zongea",
    index: "Technical school web platform serving 900+ students",
    kind: "Web platform",
    role: "Lead developer · team of 4",
    summary:
      "The web platform for a technical school serving over 900 students, supporting enrollment and institutional information online.",
    metrics: [["Students served", "500+"]],
    stack: ["Next.js", "React", "Node.js"],
    image: "/images/zongea.png",
    link: "https://zongeatech.com",
  },
];

export const skills = [
  ["Languages", ["JavaScript", "TypeScript", "SQL"]],
  ["Frontend", ["React", "Next.js", "React Native"]],
  ["Backend", ["Node.js", "Express", "NestJS", "REST APIs"]],
  ["Data", ["PostgreSQL", "MongoDB"]],
  ["Infrastructure", ["Docker", "AWS", "Vercel", "Render", "Linux administration"]],
  ["Ways of working", ["Team leadership", "Code review", "Agile"]],
];

export const experience = [
  {
    role: "Junior Software Developer",
    org: "Walamen Software Development Company",
    period: "Feb 2024 – Present",
    points: [
      "Lead small teams of 3–4 developers across concurrent products, owning architecture, code review, and mentoring.",
      "Build full-stack web and mobile applications and deploy them with Docker to AWS, Vercel, and Render.",
      "Administer Linux servers — web server, database, and system configuration — for hosted applications.",
      "Work directly with non-technical stakeholders to turn operational needs into reliable software.",
    ],
  },
];

export const certifications = [
  ["Anthropic Academy", "AI Fluency & AI Foundations"],
  ["ODC Digital Coding School", "Software Development"],
  ["Udemy", "Full-Stack Web Development"],
];
