
/////////////////////today///////////////////////
import {
  mobile,
  backend,
  creator,
  web,

  javascript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  c,
  cpp,
  python,
  threejs,
  threejsmobile,
  aws,
  ardent,
  bit_mesra,

  codeforce,
  codechef,
  geeksforgeeks,
  leetcode,
  colelio,

  firstphoto

} from "../assets";

import portfolioHome from "../assets/portfolio/home.jpg";
import portfolioProfile from "../assets/portfolio/profile.jpg";
import portfolioExperience from "../assets/portfolio/experience.jpg";
import portfolioProjects from "../assets/portfolio/projects.jpg";
import fullstack from "../assets/fullstack.svg";
import aiIcon from "../assets/ai.svg";
import deepLearningIcon from "../assets/deeplearning.svg";
import express from "../assets/tech/express.svg";
import mysql from "../assets/tech/mysql.svg";
import redis from "../assets/tech/redis.svg";
import sql from "../assets/tech/sql.svg";
import projectChatting from "../assets/projects/chatting.jpg";
import projectSnapgram from "../assets/projects/snapgram.svg";
import projectTodo from "../assets/projects/todo.jpg";
import projectPassword from "../assets/projects/password.jpg";
import { sectionConfig } from "./site";

export * from "./site";

export const navLinks = sectionConfig
  .filter((section) => section.enabled && section.nav)
  .map(({ id, nav }) => ({ id, title: nav }));

// const services1 = [
//   {
//     title: " MERN Stack Developer",
//     icon: web,
//   },
//   {
//     title: "Frontend Developer",
//     icon: mobile,
//   },
//   {
//     title: "Backend Developer",
//     icon: backend,
//   },

//   {
//     title: "Deep Learning Developer",
//     icon: backend,
//     badge: HELLO
//   },
//     {
//     title: "AI / ML Engineer ",
//     icon: backend,
//   },
// ];


const services = [
  {
    title: "MERN Stack Developer",
    icon: web,
    badge: "MongoDB, Express, React, Node.js",
  },
  {
    title: "Full Stack Developer",
    icon: fullstack,
    badge: "React, Tailwind, REST APIs, MySQL",
  },
  {
    title: "AI / ML Engineer",
    icon: aiIcon,
    badge: "Python, TensorFlow, PyTorch",
  },
  {
    title: "Deep Learning Developer",
    icon: deepLearningIcon,
    badge: "Python, Keras, OpenCV",
  },
];
  

/* The tile grid in the Technology Stack section. One group per row, read in a
   fixed order: the languages first, then the layers built on top of them. */
const techStack = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "C", icon: c },
      { name: "C++", icon: cpp },
      { name: "Python", icon: python },
      { name: "JavaScript", icon: javascript },
      { name: "SQL", icon: sql },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: [
      { name: "HTML", icon: html },
      { name: "CSS", icon: css },
      { name: "Tailwind CSS", icon: tailwind },
      { name: "React JS", icon: reactjs },
      { name: "Redux Toolkit", icon: redux },
      { name: "Three JS", icon: threejs, mobileIcon: threejsmobile },
    ],
  },
  {
    id: "backendAndDatabases",
    title: "Backend, Databases & Tools",
    items: [
      { name: "Node JS", icon: nodejs },
      { name: "Express.js", icon: express },
      { name: "MongoDB", icon: mongodb },
      { name: "MySQL", icon: mysql },
      { name: "Redis", icon: redis },
      { name: "Git / GitHub", icon: git },
    ],
  },
];

// Text-only skill cards, taken from the resume.
const skillGroups = [
  {
    title: "Core CS Subjects",
    subtitle: "The foundations I build on",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "DBMS", "Computer Networks", "Algorithm Design", "Complexity Analysis"],
  },
  {
    title: "AI & Deep Learning",
    subtitle: "Teaching models to learn",
    items: ["Deep Learning", "PyTorch", "TensorFlow", "Keras", "OpenCV", "MATLAB"],
  },
  {
    title: "Backend & Security",
    subtitle: "Fast, safe server-side systems",
    items: ["REST APIs", "JWT Authentication", "Role-Based Access Control", "Mongoose", "Redis Caching", "Performance Optimization", "Scalable Systems"],
  },
  {
    title: "Tools & Practices",
    subtitle: "How I ship and collaborate",
    items: ["GitHub Actions (CI/CD)", "Postman", "Linux", "Vercel", "Render", "VS Code", "Agile", "Code Review", "Debugging"],
  },
];

const experiences = [
  {
    title: "Software Development Intern",
    company_name: "Ardent Software",
    location: "Remote",
    icon: ardent,
    date: "May 2026 – Jul 2026",
    points: [
      "Built responsive, accessible React.js product, cart and order pages for a MERN e-commerce app with 500+ products, following WCAG 2.0 and testing across mobile, Mac and PC.",
      "Designed modular REST APIs in Node.js and Express.js for users, products, inventory and orders, secured with JWT authentication and role-based access control, and validated in Postman.",
      "Worked in an Agile team across the full SDLC using Git, pull requests and code reviews, and independently owned debugging and error handling.",
    ],
  },
  {
    title: "AI Research Intern",
    company_name: "BIT Mesra (BIT-SIPAR 2026), Dept. of ECE",
    location: "Ranchi",
    icon: bit_mesra,
    date: "Jun 2026 – Jul 2026",
    points: [
      "Built an end-to-end deep learning receiver for FSIM wireless systems in PyTorch (1-D ResNet, 1.1M parameters), replacing 4 classical signal-processing blocks without any channel knowledge.",
      "Beat the published FSIM-Net (IEEE Comm. Letters, 2025) by 4.4–4.6 dB and the best classical receiver by 1.5–1.9 dB at a BER of 10⁻² (16QAM), on all 7 unseen channels.",
      "Analyzed signal and channel issues across 3.8M simulated frames on Linux, ported MATLAB code to Python with a 100% match, and found and fixed a 2 dB bug.",
    ],
  },
];

const CodingProfile = [
  {
    name: "Codolio",
    username: "ayushi48",
    link: "https://codolio.com/profile/ayushi48",
    image: colelio,
    achievements: [
      {
        problem: "668",
        activeDays: "321",
      },
    ],
  },
  {
    name: "GeeksForGeeks",
    username: "ayushi48",
    link: "https://www.geeksforgeeks.org/profile/ayushi48",
    image: geeksforgeeks,
    achievements: [
      {
        Rank: "125(Institute Rank)",
        problem: "169",
      },
    ],
  },
  {
    name: "LeetCode",
    username: "ayushi48",
    link: "https://leetcode.com/u/ayushi48/",
    image: leetcode,
    achievements: [
      {
        Rank: "1512(contest rating)",
        problem: "504",
      },
    ],
  },
  {
    name: "CodeChef",
    username: "zany_hyena_73",
    link: "https://www.codechef.com/users/zany_hyena_73",
    image: codechef,
    achievements: [
      {
        Rank: "785(Global Rank, CodeChef Challenge)",
      },
    ],
  },
];

const MyclickPhoto = [
  {
    date: "12/05/2023",
    place: "balachadi",
    image: "https://res.cloudinary.com/dejblby8o/image/upload/v1753784466/IMG_20230208_080628_yssife.jpg",
  },
];

const Achievements = [
  {
    name: "GSSoC 25",
    description: " Technical Contributor – GSSoC'25:Selected as a Technical Contributor for a nationally recognized open-source program, actively onboarding to large-scale projects, understanding codebases, workflows, and contribution guidelines while preparing to contribute using Git/GitHub and industry-standard development practices.",
    date: "29/01/2025",
    items: [
      {
        id: 1,
        img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767102764/gssoc_xjzkgj.png",
      },
    ],
  },
  {
    name: "Academic Excellence",
    description: " Class 12th School Topper: Achieved School Topper distinction by consistently ranking #1 at the school level, demonstrating strong academic performance, analytical thinking, and problem-solving skills across core subjects, along with discipline, effective time management, and a results-driven learning approach that built a solid foundation in logical reasoning and quantitative analysis for long-term technical proficiency.",
    date: "24/04/2022",
    items: [
      {
        id: 1,
        img: "https://res.cloudinary.com/dyjgl5yrr/image/upload/v1766053163/12TH_pos5gq.jpg",
      },
      {
        id: 2,
        img: "https://res.cloudinary.com/dyjgl5yrr/image/upload/v1766053127/12_npwust.jpg",
      },
    ],
  },
  {
    name: "Academic Excellence",
    description: " Class 10 School Topper: Secured School Topper distinction in Class 10 by consistently achieving top academic performance, demonstrating strong analytical thinking, problem-solving ability, and conceptual clarity across core subjects, while exhibiting discipline, time management, and a structured learning approach that built a strong foundation for advanced technical and engineering studies",
    date: "24/04/2020",
    items: [
      {
        id: 1,
        img: "https://res.cloudinary.com/dyjgl5yrr/image/upload/v1766053094/TENTH_dglyp9.jpg",
      },
    ],
  },
];

// const projects = [




//   // 1
//   {
//     name: "LogixAI",
//     description:
//       "AI-powered web platform with a ChatGPT-style conversational assistant, a drag-and-drop website builder that outputs production-ready HTML/CSS/JS, and intelligent image tools for format conversion and background removal — all backed by secure API integration and optimised data pipelines.",
//     tags: [
//       { name: "HTML",     color: "blue-text-gradient"  },
//       { name: "React",    color: "green-text-gradient" },
//       { name: "Tailwind", color: "pink-text-gradient"  },
//     ],
//     link: "https://projectcomingsoon-sigma.vercel.app/",
//     status: "",
//     item: [
//       { id: 1, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/4_y94uvw.jpg"  },
//       { id: 2, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/2_mlobjj.jpg"  },
//       { id: 3, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107154/5_nqlq1z.jpg"  },
//       { id: 4, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/1_phzeiq.jpg"  },
//       { id: 5, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/3_lis0w9.jpg"  },
//       { id: 6, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107154/6_v7qnsm.jpg"  },
//     ],
//     source_code_link: "https://github.com/shubham-kumar145/Weather-sk",
//   },
//   // 2
//   {
//     name: "ALGOARENA",
//     description:
//       "Full-stack competitive coding platform with JWT-based auth and RBAC for admin/user roles. Admins manage problems end-to-end; users write, execute, and submit code via Judge0 API. Features an AI support chatbot, Stripe-powered premium gating, and real-time submission evaluation.",
//     tags: [
//       { name: "HTML",    color: "blue-text-gradient"   },
//       { name: "TAILWIND",color: "green-text-gradient"  },
//       { name: "REACT",   color: "yellow-text-gradient" },
//     ],
//     link: "https://algoleague.vercel.app/",
//     status: "complete",
//     item: [
//       { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
//       { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
//       { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
//     ],
//     source_code_link: "https://github.com/shubham-kumar145/CodeBeast-sk",
//   },
//   // 3
//   {
//     name: "Stylish-Wear-Aesthetics",
//     description:
//       "Production-grade e-commerce platform with JWT + cookie-based auth and RBAC. Separate admin and user dashboards support live product creation, updates, and inventory management — wrapped in a fully responsive, performance-optimised UI with protected routes throughout.",
//     tags: [
//       { name: "HTML",    color: "blue-text-gradient"   },
//       { name: "TAILWIND",color: "green-text-gradient"  },
//       { name: "REACT",   color: "yellow-text-gradient" },
//     ],
//     link: "https://swa-shopping.vercel.app/",
//     status: "complete",
//     item: [
//       { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788080/Screenshot_2025-07-29_164512_ktl9ej.png" },
//       { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788079/Screenshot_2025-07-29_164538_ekcpdu.png" },
//       { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164600_h3v6uk.png" },
//       { id: 4, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164617_vm3boi.png" },
//       { id: 5, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164854_uggkge.png" },
//       { id: 6, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164812_og8ves.png" },
//     ],
//     source_code_link: "https://github.com/shubham-kumar145/Smartstocker-sk",
//   },
//   // 4
//   {
//     name: "PORTFOLIO WEBSITE",
//     description:
//       "Responsive personal portfolio built with React and Tailwind CSS, featuring reusable component architecture, optimised performance, and cross-browser compatibility. Integrates interactive 3D visuals via Three.js to demonstrate advanced frontend capability.",
//     tags: [
//       { name: "HTML",    color: "blue-text-gradient"  },
//       { name: "TAILWIND",color: "green-text-gradient" },
//       { name: "THREE JS",color: "pink-text-gradient"  },
//       { name: "REACT",   color: "orange-text-gradient"},
//     ],
//     link: "https://ayushikumari.me/",
//     status: "complete",
//     item: [
//       { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783511/profile2_kqkxil.png" },
//       { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783509/profile3_ne54gu.png" },
//       { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783509/profile1_bvsebo.png" },
//       { id: 4, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783821/profile4_nrhyx3.png" },
//     ],
//     source_code_link: "https://github.com/shubham-kumar145/Portfolio-sk",
//   },



 






  
//   // 5
//   {
//     name: "Weather Website",
//     description:
//       "Real-time weather app powered by the OpenWeatherMap API, displaying live temperature, humidity, and wind data with city-based search. Uses React state-driven rendering, conditional weather icons, and Tailwind CSS for a responsive, device-agnostic layout.",
//     tags: [
//       { name: "HTML",       color: "blue-text-gradient"  },
//       { name: "CSS",        color: "green-text-gradient" },
//       { name: "JAVASCRIPT", color: "pink-text-gradient"  },
//     ],
//     link: "https://weather-web-sk.vercel.app/",
//     status: "complete",
//     item: [
//       { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783810/weather1_f5znfg.png" },
//       { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783809/weather2_tdszgv.png" },
//     ],
//     source_code_link: "https://github.com/shubham-kumar145/Weather-sk",
//   },
// ];



// Hackathons and roles, shown as text cards under the achievements.
const highlights = [
  {
    name: "Smart India Hackathon",
    tag: "Top 5",
    description: "Ranked in the top 5 among 50+ teams in the internal round at BIT Mesra.",
  },
  {
    name: "Flipper Hackathon 28.1",
    tag: "Hackathon",
    description: "Built a full-stack web app during the hackathon.",
  },
  {
    name: "Technical Member, GDSC BIT Mesra",
    tag: "Oct 2024 – Present",
    description: "Ran Cloud and AI workshops for 250+ students and boosted turnout by 30%.",
  },
  {
    name: "Content Coordinator, SDS BIT Mesra",
    tag: "Jan 2025 – Present",
    description: "Led AI/ML outreach for 300+ students and raised participation by 25%.",
  },
];

const projects = [

  // ── Web Dev Projects ── largest and most complete first ──

  // 1
  {
    name: "Smart Wear Aesthetics",
    type: "web",
    category: "E-COMMERCE",
    description:
      "Full-stack MERN e-commerce platform with JWT authentication, a role-based admin dashboard, PayPal checkout, Cloudinary image uploads, and product and order management.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "Redux", color: "yellow-text-gradient" },
      { name: "PayPal", color: "orange-text-gradient" },
    ],
    link: "https://smart-wear-aesthetics.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788080/Screenshot_2025-07-29_164512_ktl9ej.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788079/Screenshot_2025-07-29_164538_ekcpdu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164600_h3v6uk.png" },
      { id: 4, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164617_vm3boi.png" },
      { id: 5, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164854_uggkge.png" },
      { id: 6, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753788078/Screenshot_2025-07-29_164812_og8ves.png" },
    ],
    source_code_link: "https://github.com/ayushi48/Smart_Wear_Aesthetics",
  },

  // 2
  {
    name: "AlgoLeague",
    type: "web",
    category: "FULL STACK",
    description:
      "Online judge platform where users solve problems and run code in multiple languages through Judge0, with JWT authentication, role-based access, Redis sessions and submission tracking.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "Redis", color: "yellow-text-gradient" },
      { name: "Judge0", color: "orange-text-gradient" },
    ],
    link: "https://algo-league1.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
    ],
    source_code_link: "https://github.com/ayushi48/AlgoLeague1",
  },

  // 3
  {
    name: "LogixAI",
    type: "web",
    category: "AI PLATFORM",
    description:
      "AI productivity platform with a Gemini-powered chat assistant, an AI website builder, image format conversion and background removal in one workspace.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "Redis", color: "yellow-text-gradient" },
      { name: "Gemini AI", color: "orange-text-gradient" },
    ],
    link: "https://logixai-two.vercel.app/",
    status: "",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/4_y94uvw.jpg"  },
      { id: 2, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/2_mlobjj.jpg"  },
      { id: 3, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107154/5_nqlq1z.jpg"  },
      { id: 4, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/1_phzeiq.jpg"  },
      { id: 5, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107155/3_lis0w9.jpg"  },
      { id: 6, img: "https://res.cloudinary.com/dkbowuecy/image/upload/v1767107154/6_v7qnsm.jpg"  },
    ],
    source_code_link: "https://github.com/ayushi48/Logixai",
  },

  // 4
  {
    name: "Chatting",
    type: "web",
    category: "REAL-TIME",
    description:
      "Real-time chat application with Socket.io messaging, live online and offline presence, JWT authentication and a responsive React interface.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "Socket.io", color: "pink-text-gradient" },
      { name: "MongoDB", color: "yellow-text-gradient" },
    ],
    link: "https://chatting-1h4p.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: projectChatting },
    ],
    source_code_link: "https://github.com/ayushi48/Chatting",
  },

  // 5
  {
    name: "Snapgram",
    type: "web",
    category: "SOCIAL MEDIA",
    description:
      "Social media platform with user authentication, post creation, image uploads and social interactions, built with React, TypeScript and Appwrite.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "TypeScript", color: "green-text-gradient" },
      { name: "Appwrite", color: "pink-text-gradient" },
      { name: "Tailwind", color: "yellow-text-gradient" },
    ],
    link: "",
    status: "complete",
    item: [
      { id: 1, img: projectSnapgram },
    ],
    source_code_link: "https://github.com/ayushi48/snapgram",
  },

  // 6
  {
    name: "PORTFOLIO WEBSITE",
    type: "web",
    category: "PORTFOLIO",
    description:
      "This website: a responsive React and Tailwind CSS portfolio with a code-editor style developer profile and interactive 3D visuals built with Three.js.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Tailwind", color: "green-text-gradient" },
      { name: "Three.js", color: "pink-text-gradient" },
    ],
    link: "https://ayushikumari.me/",
    status: "complete",
    item: [
      { id: 1, img: portfolioHome },
      { id: 2, img: portfolioProfile },
      { id: 3, img: portfolioExperience },
      { id: 4, img: portfolioProjects },
    ],
    source_code_link: "https://github.com/ayushi48/Portfolio_updated",
  },

  // 7
  {
    name: "To-Do List",
    type: "web",
    category: "PRODUCTIVITY",
    description:
      "Productivity dashboard with task priorities, a calendar, reminders, a focus timer and themes, with all data saved in the browser.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Redux", color: "green-text-gradient" },
      { name: "Tailwind", color: "pink-text-gradient" },
    ],
    link: "https://to-do-listbyak.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: projectTodo },
    ],
    source_code_link: "https://github.com/ayushi48/To-Do-List",
  },

  // 8
  {
    name: "Weather Website",
    type: "web",
    category: "WEB APP",
    description:
      "Weather dashboard with city search, live conditions, hourly temperature charts, wind, rain and UV details, and a 7-day forecast.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "JavaScript", color: "pink-text-gradient" },
    ],
    link: "https://weather-web-sk.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783810/weather1_f5znfg.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753783809/weather2_tdszgv.png" },
    ],
    source_code_link: "https://github.com/ayushi48/weather_website",
  },

  // 9
  {
    name: "Password Generator",
    type: "web",
    category: "UTILITY",
    description:
      "Client-side password generator with length and character controls, a strength indicator, history and one-click copy.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "JavaScript", color: "pink-text-gradient" },
    ],
    link: "https://password-generator-by-ayushi.netlify.app/",
    status: "complete",
    item: [
      { id: 1, img: projectPassword },
    ],
    source_code_link: "https://github.com/ayushi48/Password-genertor-by-ak",
  },

  // ── AI / ML / DL Projects ─────────────────────────────────

  // ML 1
  {
    name: "ALGOARENA",
    type: "ml",
    category: "AI PLATFORM",
    description:
      "Full-stack competitive coding platform with JWT-based auth and RBAC for admin/user roles. Admins manage problems end-to-end; users write, execute, and submit code via Judge0 API. Features an AI support chatbot, Stripe-powered premium gating, and real-time submission evaluation.",
    tags: [
      { name: "HTML",    color: "blue-text-gradient"   },
      { name: "TAILWIND",color: "green-text-gradient"  },
      { name: "REACT",   color: "yellow-text-gradient" },
    ],
    link: "https://algoleague.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
    ],
    source_code_link: "https://github.com/shubham-kumar145/CodeBeast-sk",
  },

  // ML 2
  {
    name: "ALGOARENA",
    type: "ml",
    category: "AI PLATFORM",
    description:
      "Full-stack competitive coding platform with JWT-based auth and RBAC for admin/user roles. Admins manage problems end-to-end; users write, execute, and submit code via Judge0 API. Features an AI support chatbot, Stripe-powered premium gating, and real-time submission evaluation.",
    tags: [
      { name: "HTML",    color: "blue-text-gradient"   },
      { name: "TAILWIND",color: "green-text-gradient"  },
      { name: "REACT",   color: "yellow-text-gradient" },
    ],
    link: "https://algoleague.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
    ],
    source_code_link: "https://github.com/shubham-kumar145/CodeBeast-sk",
  },

  // ML 3
  {
    name: "ALGOARENA",
    type: "ml",
    category: "AI PLATFORM",
    description:
      "Full-stack competitive coding platform with JWT-based auth and RBAC for admin/user roles. Admins manage problems end-to-end; users write, execute, and submit code via Judge0 API. Features an AI support chatbot, Stripe-powered premium gating, and real-time submission evaluation.",
    tags: [
      { name: "HTML",    color: "blue-text-gradient"   },
      { name: "TAILWIND",color: "green-text-gradient"  },
      { name: "REACT",   color: "yellow-text-gradient" },
    ],
    link: "https://algoleague.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
    ],
    source_code_link: "https://github.com/shubham-kumar145/CodeBeast-sk",
  },

  // ML 4
  {
    name: "ALGOARENA",
    type: "ml",
    category: "AI PLATFORM",
    description:
      "Full-stack competitive coding platform with JWT-based auth and RBAC for admin/user roles. Admins manage problems end-to-end; users write, execute, and submit code via Judge0 API. Features an AI support chatbot, Stripe-powered premium gating, and real-time submission evaluation.",
    tags: [
      { name: "HTML",    color: "blue-text-gradient"   },
      { name: "TAILWIND",color: "green-text-gradient"  },
      { name: "REACT",   color: "yellow-text-gradient" },
    ],
    link: "https://algoleague.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
    ],
    source_code_link: "https://github.com/shubham-kumar145/CodeBeast-sk",
  },

  // ML 5
  {
    name: "ALGOARENA",
    type: "ml",
    category: "AI PLATFORM",
    description:
      "Full-stack competitive coding platform with JWT-based auth and RBAC for admin/user roles. Admins manage problems end-to-end; users write, execute, and submit code via Judge0 API. Features an AI support chatbot, Stripe-powered premium gating, and real-time submission evaluation.",
    tags: [
      { name: "HTML",    color: "blue-text-gradient"   },
      { name: "TAILWIND",color: "green-text-gradient"  },
      { name: "REACT",   color: "yellow-text-gradient" },
    ],
    link: "https://algoleague.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
    ],
    source_code_link: "https://github.com/shubham-kumar145/CodeBeast-sk",
  },

  // ML 6
  {
    name: "ALGOARENA",
    type: "ml",
    category: "AI PLATFORM",
    description:
      "Full-stack competitive coding platform with JWT-based auth and RBAC for admin/user roles. Admins manage problems end-to-end; users write, execute, and submit code via Judge0 API. Features an AI support chatbot, Stripe-powered premium gating, and real-time submission evaluation.",
    tags: [
      { name: "HTML",    color: "blue-text-gradient"   },
      { name: "TAILWIND",color: "green-text-gradient"  },
      { name: "REACT",   color: "yellow-text-gradient" },
    ],
    link: "https://algoleague.vercel.app/",
    status: "complete",
    item: [
      { id: 1, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161554_enr9uk.png" },
      { id: 2, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786383/Screenshot_2025-07-29_161517_ezzkzu.png" },
      { id: 3, img: "https://res.cloudinary.com/dejblby8o/image/upload/v1753786384/Screenshot_2025-07-29_161622_hou4bo.png" },
    ],
    source_code_link: "https://github.com/shubham-kumar145/CodeBeast-sk",
  },
];



const certificationsData = [
  {
    id: "ardent",
    platform: "ARDENT SOFTWARE",
    issuer: "ACADEMY OF SKILL DEVELOPMENT",
    title: "Industrial Internship — Full Stack Web Development using MERN Stack",
    topics: ["MERN Stack", "E-Commerce Platform", "10 Weeks"],
    date: "2026",
    file: "/certificates/ardent-internship.pdf",
    icon: "💼",
  },
  {
    id: "sipar",
    platform: "BIT MESRA",
    issuer: "DEPT. OF ECE",
    title: "Summer Internship Program for Advanced Research (BIT-SIPAR 2026)",
    topics: ["Advanced Research", "Electronics & Communication", "Internship"],
    date: "2026",
    file: "/certificates/bit-sipar-internship.pdf",
    icon: "🔬",
  },
  {
    id: 1,
    platform: "ALGOUNIVERSITY",
    issuer: "MANAS KUMAR VERMA",
    title: "Graph Theory Programming Camp",
    topics: ["Graph Theory", "Advanced Graph Problems", "DSA"],
    date: "2026",
    file: "https://drive.google.com/file/d/1-2mT1il6-QtnXxgVtteO2gM8btXUIF88/preview",
    fileName: "Ayushi_GraphTheory_Certificate.png",
    icon: "🥇",
  },
  {
    id: 2,
    platform: "FORAGE",
    issuer: "SKYSCANNER",
    title: "Front-End Software Engineering Job Simulation",
    topics: ["React Web App", "Frontend Engineering", "Job Simulation"],
    date: "2026",
    file: "https://drive.google.com/file/d/1DsiFjlI9UFU6rS5eBgARV5AfKYCqKmEg/preview",
    fileName: "Ayushi_Skyscanner_FrontEnd_Certificate.png",
    icon: "🏆",
  },
];



const educationData = [
  {
    period: "2023 — Present",
    degree: "B.Tech — Electronics & Communication Engineering",
    school: "Birla Institute of Technology, Mesra",
    location: "Ranchi, Jharkhand",
    score: "8.63 / 10",
    scoreLabel: "CGPA",
    status: "ongoing",
    detail: "Core focus on Signal Processing, Embedded Systems & Software Engineering",
  },
  {
    period: "2021-2022",
    degree: "Intermediate (Class XII) — CBSE",
    school: "Sharda Global School",
    location: "Ranchi, Jharkhand",
    score: "92.8%",
    scoreLabel: "Percentage",
    status: "completed",
    detail: "School Topper · Physics, Chemistry, Mathematics",
  },
  {
    period: "2019-2020",
    degree: "Matriculation (Class X) — CBSE",
    school: "Sharda Global School",
    location: "Ranchi, Jharkhand",
    score: "95.8%",
    scoreLabel: "Percentage",
    status: "completed",
    detail: "School Topper · All Subjects",
  },
];

export { skillGroups, highlights, services, techStack, experiences, CodingProfile, MyclickPhoto, projects, Achievements, educationData, certificationsData };
