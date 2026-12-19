// All site content lives here. Edit this file to update the portfolio.
import {
  SiReact, SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiSqlite, SiSequelize, SiMui,
  SiTailwindcss, SiBootstrap, SiJavascript, SiCapacitor, SiGooglegemini,
  SiGoogleappsscript, SiPostman, SiGit, SiGithub, SiCplusplus, SiJsonwebtokens, SiMongoose,
} from "react-icons/si";
import { FaJava, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { VscAzure, VscVscode } from "react-icons/vsc";
import {
  HiOutlineSparkles, HiOutlineTruck, HiOutlineTicket, HiOutlineCurrencyRupee,
  HiOutlineShoppingBag, HiOutlineFingerPrint, HiOutlineQrCode,
} from "react-icons/hi2";

const base = import.meta.env.BASE_URL;
export const asset = (p) => `${base}${p}`;

export const profile = {
  name: "Aman Gadwal",
  firstName: "Aman",
  role: "Full-Stack MERN Developer",
  location: "Bengaluru, India",
  email: "amangadwal001@gmail.com",
  phone: "+91 9015106615",
  resume: asset("Aman_Gadwal_Resume.pdf"),
  mask: asset("images/spidey-lit.png"),
  portrait: asset("images/aman-lit.png"),
  roles: [
    "Full-Stack MERN Developer",
    "React.js Engineer",
    "Node.js & REST API Builder",
    "Cross-Platform App Developer",
  ],
  tagline:
    "I build production web and mobile apps, from AI-assisted hiring platforms to offline-first sales apps, with React, Node.js and SQL/NoSQL databases.",
  summary: [
    "I'm a Full-Stack MERN Developer at Kumudu Software Solutions in Bengaluru, with 1.5 years of experience shipping production web and mobile applications.",
    "I've built AI-assisted hiring systems, travel ERP platforms, offline-first sales apps, employee management tools and e-commerce platforms. Most of my work is in React.js, Node.js, Express.js and REST APIs, backed by MySQL, MongoDB or SQLite.",
    "I like the parts of a system that keep it trustworthy: JWT authentication, role-based access control, multi-tenant data isolation and third-party integrations. With Capacitor I take the same React skills to Android and iOS.",
  ],
  stats: [
    { value: 1.5, suffix: "+", label: "Years building production apps", decimals: 1 },
    { value: 7, suffix: "", label: "Production projects shipped" },
    { value: 3, suffix: "", label: "Apps built solo, end-to-end" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aman-gadwal-126639214/", key: "linkedin" },
    { label: "GitHub", href: "https://github.com/AmanGadwal29", key: "github" },
    { label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/user/20beevxfl/", key: "gfg" },
    { label: "Instagram", href: "https://www.instagram.com/_aman_gadwal_/", key: "instagram" },
  ],
};

export const skillGroups = [
  {
    title: "Frontend & Mobile",
    blurb: "Responsive, component-driven interfaces, plus native apps through Capacitor.",
    items: [
      { name: "React.js", icon: SiReact, color: "#61dafb" },
      { name: "React Hooks", icon: SiReact, color: "#61dafb" },
      { name: "Material-UI", icon: SiMui, color: "#2f9bff" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#a07cf8" },
      { name: "Capacitor", icon: SiCapacitor, color: "#53b9ff" },
    ],
  },
  {
    title: "Backend",
    blurb: "REST APIs with auth, permissions and tenant isolation built in from day one.",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#6cc24a" },
      { name: "Express.js", icon: SiExpress, color: "#e5e7eb" },
      { name: "REST API Design", icon: SiPostman, color: "#ff6c37" },
      { name: "JWT Auth", icon: SiJsonwebtokens, color: "#d63aff" },
      { name: "RBAC", icon: HiOutlineFingerPrint, color: "#f0282d" },
      { name: "Multi-Tenancy", icon: HiOutlineSparkles, color: "#f0282d" },
    ],
  },
  {
    title: "Databases & ORMs",
    blurb: "Normalized relational schemas, document stores and on-device storage.",
    items: [
      { name: "MySQL", icon: SiMysql, color: "#4f9cd6" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "SQLite", icon: SiSqlite, color: "#6bb5e8" },
      { name: "Sequelize", icon: SiSequelize, color: "#3b9fe6" },
      { name: "Mongoose", icon: SiMongoose, color: "#d14b4b" },
    ],
  },
  {
    title: "Integrations & Cloud",
    blurb: "Connecting apps to AI models, cloud storage and Google Workspace.",
    items: [
      { name: "Google Gemini API", icon: SiGooglegemini, color: "#8e9bff" },
      { name: "Azure Blob Storage", icon: VscAzure, color: "#3aa0ff" },
      { name: "Google Apps Script", icon: SiGoogleappsscript, color: "#f5b400" },
    ],
  },
  {
    title: "Languages & Tools",
    blurb: "The everyday toolkit, plus a CS foundation in DSA and OOP.",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "SQL", icon: SiMysql, color: "#4f9cd6" },
      { name: "HTML", icon: FaHtml5, color: "#f06529" },
      { name: "CSS", icon: FaCss3Alt, color: "#2965f1" },
      { name: "Core Java", icon: FaJava, color: "#f89820" },
      { name: "C++", icon: SiCplusplus, color: "#659ad2" },
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "#e5e7eb" },
      { name: "VS Code", icon: VscVscode, color: "#3ea6f0" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
    ],
  },
];

export const marqueeTech = [
  SiReact, SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiSqlite, SiTailwindcss, SiMui,
  SiCapacitor, SiGooglegemini, VscAzure, SiJavascript, SiSequelize, SiGit, SiPostman,
];

export const projects = [
  {
    id: "ai-hiring",
    img: asset("projects/ai-hiring.jpg"),
    title: "AI-Powered HR Hiring & AI Interview Module",
    short: "AI Hiring & Interviews",
    org: "Kumudu Software Solutions",
    type: ["web", "ai"],
    icon: HiOutlineSparkles,
    gradient: "from-red-600/45 via-rose-900/20 to-blue-700/40",
    overview:
      "An AI-assisted recruitment platform covering job creation, candidate intake, AI resume screening, recorded AI video interviews, automated scoring and an HR review dashboard.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Gemini API", "Azure Blob Storage", "JWT"],
    highlights: [
      "Developed REST APIs using Node.js and Express.js for the hiring and interview workflows.",
      "Worked with 8 core MySQL tables and versioned database migrations.",
      "Integrated the Google Gemini API with structured JSON responses, retries and error handling.",
      "Built browser-based interview recording in React.js with uploads to Azure Blob Storage.",
      "Implemented revocable JWT candidate interview links and multi-tenant data isolation.",
    ],
    featured: true,
  },
  {
    id: "travel-erp",
    img: asset("projects/travel-erp.jpg"),
    title: "Travel ERP Management System",
    short: "Travel ERP",
    org: "Kumudu Software Solutions",
    type: ["web"],
    icon: HiOutlineTruck,
    gradient: "from-blue-700/45 via-blue-950/20 to-red-600/30",
    overview:
      "A travel operations platform covering customers, drivers, vehicles, bookings and analytics.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Sequelize", "REST APIs"],
    highlights: [
      "Developed REST APIs using Node.js and Express.js for customer, driver, vehicle and booking modules.",
      "Designed normalized MySQL schemas using Sequelize.",
      "Implemented multi-tenant isolation by scoping every query and record to a store_id.",
    ],
  },
  {
    id: "dailytick",
    img: asset("projects/dailytick.jpg"),
    title: "DailyTick: Performance Tracking & Ticketing",
    short: "DailyTick",
    org: "Kumudu Software Solutions",
    type: ["web"],
    icon: HiOutlineTicket,
    gradient: "from-red-700/40 via-zinc-900/20 to-blue-600/35",
    overview: "A platform for employee performance tracking and customer ticket management.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Material-UI"],
    highlights: [
      "Developed weekly performance analytics using MySQL.",
      "Implemented role-based access for administrators, managers and employees.",
      "Built ticketing interfaces using React.js and Material-UI, supporting ticket creation, assignment, status transitions and lifecycle tracking.",
    ],
  },
  {
    id: "gold-savings",
    img: asset("projects/gold-savings.jpg"),
    title: "Gold Savings Scheme Application",
    short: "Gold Savings",
    org: "Kumudu Software Solutions",
    type: ["web"],
    icon: HiOutlineCurrencyRupee,
    gradient: "from-rose-600/40 via-red-950/20 to-blue-800/35",
    overview:
      "A platform that lets customers explore gold savings plans, understand their benefits and terms, and manage their savings.",
    stack: ["React.js", "Material-UI", "Node.js", "Express.js", "MySQL"],
    highlights: [
      "Developed APIs for managing savings plans (benefits, terms and conditions) and user management.",
      "Implemented push notifications for selected users or all users.",
      "Built customer-facing and admin interfaces using React.js and Material-UI.",
    ],
  },
  {
    id: "jewellery",
    img: asset("projects/jewellery.jpg"),
    title: "Jewellery E-commerce Platform",
    short: "Jewellery Store",
    org: "Independent",
    independent: true,
    type: ["web"],
    icon: HiOutlineShoppingBag,
    gradient: "from-red-500/45 via-red-950/20 to-zinc-900/30",
    overview:
      "A full-stack jewellery e-commerce platform, developed end-to-end on my own, covering product discovery, shopping cart, checkout and order management.",
    stack: ["React.js", "Material-UI", "Node.js", "Express.js", "MySQL"],
    highlights: [
      "Built the complete frontend and backend of the application on my own.",
      "Built REST APIs for product catalog, cart operations and order processing.",
      "Developed a responsive storefront with product browsing, search and category filtering.",
      "Implemented shopping cart, checkout and order tracking functionality.",
      "Used reusable React components and hooks across the storefront.",
    ],
  },
  {
    id: "kumudu-desk",
    img: asset("projects/kumudu-desk.jpg"),
    title: "Kumudu Desk: Employee Attendance App",
    short: "Kumudu Desk",
    org: "Independent",
    independent: true,
    type: ["mobile"],
    icon: HiOutlineFingerPrint,
    gradient: "from-blue-600/45 via-indigo-950/20 to-red-700/35",
    overview:
      "A mobile employee attendance app that lets employees mark attendance using selfies, with location access and periodic location updates.",
    stack: ["React.js", "Capacitor", "SQLite"],
    highlights: [
      "Built the app end-to-end on my own using React.js and Capacitor.",
      "Implemented selfie-based attendance marking with location access.",
      "Worked on periodic location updates at 20-minute intervals.",
      "Implemented device call-log access functionality.",
    ],
  },
  {
    id: "exhibition",
    img: asset("projects/exhibition.jpg"),
    title: "Exhibition Management: Offline-First Sales App",
    short: "Exhibition Sales",
    org: "Independent",
    independent: true,
    type: ["mobile"],
    icon: HiOutlineQrCode,
    gradient: "from-red-600/40 via-blue-950/20 to-blue-600/40",
    overview:
      "An offline-first exhibition sales app that lets representatives access inventory, manage customer-specific product selections and generate orders without continuous internet connectivity.",
    stack: ["React.js", "Capacitor", "SQLite", "Google Apps Script", "Excel"],
    highlights: [
      "Built the mobile app end-to-end on my own using React.js and Capacitor.",
      "Implemented Excel import of product stock and customer pricing slabs, storing the data locally using SQLite.",
      "Implemented product selection through QR code scanning and manual tag-number entry for individual customers.",
      "Developed Excel order generation containing customer and product details.",
      "Created a Google Apps Script integration to write order data into Google Sheets.",
      "Implemented synchronization of locally stored orders when internet connectivity becomes available.",
    ],
  },
];

export const projectFilters = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "ai", label: "AI" },
  { key: "independent", label: "Independent" },
];

export const sideProjects = [
  {
    title: "Eigakan",
    img: asset("projects/eigakan.jpg"),
    description:
      "A Netflix-style movie streaming UI in React and Bootstrap, with Firebase authentication and live movie data from a public API.",
    link: "https://eigakan.netlify.app/",
    stack: ["React", "Bootstrap", "Firebase"],
  },
  {
    title: "Photography Studio Website",
    img: asset("projects/photography.jpg"),
    description:
      "A responsive brand website for a photography studio, built with HTML, CSS and JavaScript.",
    link: "https://avtarflimsandphotography.netlify.app/",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Dice It Right",
    img: asset("projects/dice.jpg"),
    description:
      "A React dice game with dynamic scoring, using React state for the game logic and player choices.",
    link: "",
    stack: ["React", "JavaScript"],
  },
];

export const journey = [
  {
    period: "June 2025 – Present",
    title: "Full-Stack MERN Developer",
    org: "Kumudu Software Solutions",
    place: "Bengaluru, India",
    kind: "work",
    points: [
      "Build REST APIs, data models and React interfaces for an AI hiring platform, a travel ERP, a ticketing system and a gold savings app.",
      "Integrate the Google Gemini API and Azure Blob Storage, and implement JWT auth, RBAC and multi-tenant isolation.",
      "Ship cross-platform mobile apps with React.js, Capacitor and SQLite, including offline-first sync.",
    ],
    tags: ["React.js", "Node.js", "MySQL", "Gemini API", "Capacitor"],
  },
  {
    period: "Sept 2024 – June 2025",
    title: "MERN Full Stack Development Training",
    org: "JSpiders",
    place: "Bengaluru, India",
    kind: "training",
    points: [
      "Training in MongoDB, Express.js, React.js and Node.js, covering full-stack development and REST API design.",
    ],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    period: "Graduated June 2024",
    title: "B.Tech in Electrical Engineering",
    org: "National Institute of Technology, Hamirpur",
    place: "Himachal Pradesh, India",
    kind: "education",
    points: ["Built a foundation in data structures, algorithms and object-oriented programming alongside engineering."],
    tags: ["DSA", "OOP", "C++", "Core Java"],
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];
