import { Project, SkillCategory, Experience, Education, Certification, Reference, ComputerOperationSkill } from '../types';

export const personalInfo = {
  name: "MD. Nabinur Islam Roni",
  shortName: "NIR",
  title: "Computer Operator | Full-Stack Software Developer",
  subTitles: ["Jr. Backend Developer", "Full-Stack Software Engineer", "Computer Operator"],
  address: "3B, Swopnopranto, Namapara, Kawlar, Dakhinkhan, Dhaka-1230, Bangladesh",
  phone: "+8801727687830",
  email: "nabinuri80@gmail.com",
  github: "https://github.com/2210alphAroni/",
  githubUsername: "alphAroni",
  linkedin: "https://www.linkedin.com/in/md-nabinur-islam-roni-46b894373/",
  whatsapp: "https://wa.me/8801727687830?text=Hi%2C%20I%20saw%20your%20portfolio!",
  portfolio: "https://nabinurislamroni.vercel.app",
  availability: "Available for Full-time Roles & Remote Projects",
  careerObjective: "Detail-oriented and computer-proficient professional with hands-on experience in software systems, database management, and server/system administration. Seeking a Computer Operator position or Full-Stack/Backend Developer role to apply strong computer literacy, data management skills, and a disciplined, clean-work-standard approach to support smooth day-to-day operations."
};

export const coreComputerSkills: ComputerOperationSkill[] = [
  {
    category: "Operating Systems",
    description: "Windows, Linux, Ubuntu — full installation, setup, configuration, troubleshooting, and routine maintenance."
  },
  {
    category: "Basic Computer Operations",
    description: "Strong general computer literacy — hardware/software setup, file management, MS Office, printer/scanner handling, and everyday troubleshooting."
  },
  {
    category: "Server Administration",
    description: "Comfortable working on servers — VPS setup, deployment, configuration, monitoring, and maintenance."
  },
  {
    category: "Database & Records Management",
    description: "PostgreSQL, SQL Server, MongoDB Atlas, SQLite — data entry, storage, query optimization, and structured retrieval."
  },
  {
    category: "Office & Documentation Tools",
    description: "Git/GitHub, VS Code, Chrome DevTools, ThunderClient, Swagger/API documentation."
  },
  {
    category: "Networking & Systems",
    description: "VPS/server configuration, Docker containerization, Redis caching, REST API handling, basic system optimization."
  },
  {
    category: "Typing & Data Handling",
    description: "Accurate data entry, form/record digitization, structured record-keeping, and spreadsheet automation."
  },
  {
    category: "Programming (Automation)",
    description: "Python, JavaScript, HTML, CSS for script automation, custom tools, and troubleshooting."
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    color: "from-cyan-500 to-blue-600",
    skills: [
      { name: "Python", level: 80, experience: "1+ Years", tag: "Best" },
      { name: "JavaScript", level: 80, experience: "1+ Years", tag: "Proficient" },
      { name: "CSS3 / HTML5", level: 90, experience: "1+ Years", tag: "Proficient" },
      { name: "SQL (PostgreSQL)", level: 70, experience: "1+ Years", tag: "Proficient" }
    ]
  },
  {
    title: "Libraries & Frameworks",
    iconName: "Layers",
    color: "from-purple-500 to-indigo-600",
    skills: [
      { name: "Django & DRF", level: 80, experience: "1+ Years", tag: "Proficient" },
      { name: "Next.js", level: 60, experience: "1+ Years", tag: "Proficient" },
      { name: "TailwindCSS & Bootstrap 5", level: 80, experience: "1+ Years", tag: "Proficient" },
      { name: "AngularJS", level: 80, experience: "1+ Years", tag: "Proficient" }
    ]
  },
  {
    title: "Database & Storage",
    iconName: "Database",
    color: "from-emerald-500 to-teal-600",
    skills: [
      { name: "PostgreSQL", level: 80, experience: "1+ Years", tag: "Proficient" },
      { name: "MongoDB Atlas", level: 80, experience: "1+ Years", tag: "Proficient" },
      { name: "SQL Server (Dapper)", level: 84, experience: "8 Months", tag: "Proficient" },
      { name: "SQLite", level: 90, experience: "1+ Years", tag: "Proficient" },
      { name: "Redis", level: 70, experience: "5 Months", tag: "Familiar" }
    ]
  },
  {
    title: "Tools, Platforms & DevOps",
    iconName: "Cpu",
    color: "from-amber-500 to-orange-600",
    skills: [
      { name: "Git & GitHub", level: 90, experience: "1.5 Years", tag: "Proficient" },
      { name: "Docker & Containerization", level: 40, experience: "1 Month", tag: "Familiar" },
      { name: "VPS Setup & Linux Admin", level: 80, experience: "5 Months", tag: "Proficient" },
      { name: "REST API & Swagger/Docs & Postman", level: 90, experience: "9 Months", tag: "Best" },
      { name: "ThunderClient & DevTools", level: 60, experience: "1+ Years", tag: "Proficient" }
    ]
  }
];

export const experiences: Experience[] = [
  {
    id: "skytech",
    role: "Project Manager",
    company: "Skytech Limited",
    location: "Dhaka, Bangladesh",
    period: "August 2025 – October 2026",
    type: "Job",
    points: [
      "Project Manager (7 months).",
      "Senior Backend Developer (3 months).",
      "Junior Backend Developer (4 months)."
    ],
    techStack: []
  },
  {
    id: "wtsolvers",
    role: "Junior Backend Developer",
    company: "WTSolvers",
    location: "Dhaka, Bangladesh",
    period: "April 2025 – August 2025",
    type: "Job",
    points: [
      "Developed and maintained server-side logic and database management systems.",
      "Supported server configuration and optimization under senior supervision.",
      "Applied clean code and efficiency standards from WTSolvers engineering guidelines."
    ],
    techStack: ["Python", "Django", "PostgreSQL", "Linux VPS", "REST API", "Clean Code"]
  },
  {
    id: "techstdio",
    role: "Intern / Trainee Software Engineer",
    company: "TechStdio Ltd.",
    location: "Dhaka, Bangladesh",
    period: "September 2024 – February 2025",
    type: "Internship",
    points: [
      "Built projects using AngularJS, .NET Web API, SQL Server and Bootstrap 5.",
      "Developed full-stack features for client bookings, service inquiries and admin workflows."
    ],
    techStack: ["AngularJS", ".NET Web API", "SQL Server", "Dapper", "Bootstrap 5"]
  },
  {
    id: "crazy-crack",
    role: "Software Tester",
    company: "Crazy Crack Software Company",
    location: "",
    period: "December 2023 – June 2024",
    type: "Job",
    points: [],
    techStack: []
  }
];

export const educationList: Education[] = [
  {
    id: "iubat",
    institute: "IUBAT University (International University of Business Agriculture and Technology)",
    program: "BSc in Computer Science",
    major: "Computer Science",
    result: "CGPA: 3.45 / 4.00",
    year: "Jan 2022 – Dec 2025",
    location: "Dhaka, Bangladesh",
    highlights: ["Active in Internal Programming Contests", "Coursework in Data Structures, Algorithms, DBMS, and Software Engineering"]
  },
  {
    id: "rlc",
    institute: "RLC — Residential Laboratory College",
    program: "HSC (Higher Secondary Certificate)",
    major: "Science",
    result: "GPA: 4.00 / 5.00",
    year: "2020",
    highlights: ["Achieved perfect GPA 4.00 in Science stream"]
  },
  {
    id: "bnb",
    institute: "B.N.B. High School",
    program: "SSC (Secondary School Certificate)",
    major: "Science",
    result: "GPA: 3.89 / 5.00",
    year: "2018",
    location: "Tangail-Mirzapur, Bangladesh",
    highlights: ["Strong foundation in Mathematics and General Sciences"]
  }
];

export const projectsData: Project[] = [
  {
    id: "agamistack",
    title: "AgamiStack",
    tagline: "Software Agency Website",
    description: "Company website for AgamiStack, Roni's software agency, presenting sector-wise services, portfolio, team, vision, mission, FAQ and direct WhatsApp or email contact.",
    fullDescription: "AgamiStack is the live company website for Roni's software agency, where he is Lead Developer and CEO. Built with Next.js, TypeScript and Tailwind CSS as a responsive PWA, it presents eight sector-wise services covering web development, mobile apps, business software, AI and automation, software engineering, server and VPS deployment, installation and training, and maintenance and support, alongside portfolio, team, vision, mission and FAQ sections.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PWA"],
    category: "Full-Stack",
    status: "Live",
    liveUrl: "https://agamistack.vercel.app",
    codeUrl: "https://github.com/2210alphAroni/AgamiStack-Software-Solutions",
    featured: true,
    imageBg: "from-teal-500 via-cyan-700 to-slate-900",
    imageUrl: "/projects/agamistack.webp",
    keyFeatures: [
      "Eight sector-wise services from web and mobile apps to AI, deployment and support",
      "Portfolio, team, vision, mission and FAQ sections",
      "Responsive PWA built with Next.js, TypeScript and Tailwind CSS",
      "Direct contact through WhatsApp and email"
    ]
  },
  {
    id: "resume-cv-maker",
    title: "Resume CV Maker",
    tagline: "Free CV & Resume Builder for Students & Freshers",
    description: "Free CV and resume builder for students and freshers with 20 unique templates, step-by-step builder and one-click PDF download.",
    fullDescription: "Resume CV Maker is a free CV and resume builder for students and freshers, built with React, Vite and Firebase. It offers 20 unique templates, a step-by-step builder and one-click PDF download — a Resume is exactly 1 page and a CV is 2–4 pages — with Google sign-in and a per-user dashboard.",
    stack: ["React", "Vite", "Firebase", "PWA"],
    category: "Full-Stack",
    status: "Live",
    liveUrl: "https://resume-cv-maker-bd.web.app",
    featured: true,
    imageBg: "from-emerald-600 via-green-700 to-teal-900",
    imageUrl: "/projects/resume-cv-maker.webp",
    keyFeatures: [
      "20 unique CV and resume templates",
      "Step-by-step builder with one-click PDF download",
      "Resume exactly 1 page, CV 2–4 pages",
      "Google sign-in with per-user dashboard"
    ]
  },
  {
    id: "wifi-scanner",
    title: "WiFi Scanner",
    tagline: "Android WiFi Scanner App",
    description: "Nearby WiFi scanner with live signal meter, best-channel advice, speed test, signal map, security check and WiFi QR scan/generate. Distributed via its APKPure listing.",
    fullDescription: "WiFi Scanner is a native Android app for scanning nearby WiFi with a live signal meter, best-channel advice, speed test, signal map and security check. Its WiFi QR scan/generate auto-detects a WiFi QR and shows the name and password immediately. The app is distributed through its APKPure listing (linked here), not a website.",
    stack: ["Android", "Java"],
    category: "Mobile/Desktop",
    status: "Live",
    liveUrl: "https://apkpure.com/p/com.maisha.wifiscanner.app",
    featured: true,
    imageBg: "from-sky-600 via-blue-700 to-indigo-800",
    imageUrl: "/projects/wifi-scanner.webp",
    keyFeatures: [
      "Live signal meter and best-channel advice",
      "Speed test and signal map",
      "Security check for nearby networks",
      "WiFi QR scan/generate that auto-detects a QR and shows name and password immediately"
    ]
  },
  {
    id: "ai-hisab-nikash",
    title: "AI Hisab Nikash",
    tagline: "Smart Expense Tracker",
    description: "Smart daily income-expense tracker with AI quick entry in Bangla/English, 55 income-expense categories, month summary, month-to-month comparison, AI advice and daily reminders.",
    fullDescription: "AI Hisab Nikash is a smart daily income-expense tracker with AI quick entry in Bangla/English (type or voice), 55 income-expense categories, month summary, month-to-month comparison, AI advice and daily reminders with offline catch-up.",
    stack: ["FastAPI", "PostgreSQL", "Python", "JavaScript", "PWA"],
    category: "Full-Stack",
    status: "Live",
    liveUrl: "https://hishab-nikash-production.up.railway.app",
    featured: true,
    imageBg: "from-amber-600 via-yellow-600 to-emerald-800",
    imageUrl: "/projects/ai-hisab-nikash.webp",
    keyFeatures: [
      "AI quick entry in Bangla/English, by typing or voice",
      "55 income-expense categories with month summary",
      "Month-to-month comparison and AI advice",
      "Daily reminders with offline catch-up"
    ]
  },
  {
    id: "nns",
    title: "NNS - Namaz Notification System",
    tagline: "Location-based Prayer-Time App",
    description: "Location-based prayer-time app with village-mosque calculation, hourly and 10-minute reminders, Azan and Jamaat notifications and offline prayer times.",
    fullDescription: "NNS (Namaz Notification System) is a location-based prayer-time app with the village-mosque calculation (Islamic Foundation Bangladesh, Karachi method, Hanafi Asr), hourly and 10-minute reminders before each prayer, Azan and Jamaat notifications, and offline prayer times.",
    stack: ["PWA", "JavaScript", "Netlify Functions", "Web Push", "Capacitor"],
    category: "Utility",
    status: "Live",
    liveUrl: "https://nns-namaz-bd.web.app",
    featured: true,
    imageBg: "from-teal-600 via-emerald-700 to-slate-900",
    imageUrl: "/projects/nns.webp",
    keyFeatures: [
      "Village-mosque calculation: Islamic Foundation Bangladesh, Karachi method, Hanafi Asr",
      "Hourly reminders, then every 10 minutes in the final hour",
      "Azan and Jamaat notifications",
      "Offline prayer times"
    ]
  },
  {
    id: "barati-cable-network",
    title: "Barati Cable Network",
    tagline: "Digital WiFi Khata",
    description: "Digital ledger for a local WiFi ISP replacing manual 12-month cards — around 350 customers, gram/para search, monthly billing by real calendar months and due tracking.",
    fullDescription: "Barati Cable Network is a digital ledger for a local WiFi ISP, replacing manual 12-month cards. It covers around 350 customers with gram/para search, monthly billing by real calendar months and due tracking.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Firebase", "PWA"],
    category: "Full-Stack",
    status: "Live",
    liveUrl: "https://bcn-barati-cable-network.web.app",
    featured: true,
    imageBg: "from-blue-600 via-indigo-700 to-purple-800",
    imageUrl: "/projects/barati-cable-network.webp",
    keyFeatures: [
      "Digital 12-month customer cards replacing the manual khata",
      "Around 350 WiFi customers",
      "Gram/para search",
      "Monthly billing by real calendar months with due tracking"
    ]
  },
  {
    id: "supporting-manager",
    title: "Supporting Manager",
    tagline: "Support & Task Management Platform",
    description: "Live support management web application for organizing support tasks, tracking activity, and improving team workflow.",
    fullDescription: "Supporting Manager is a responsive web platform built to help teams manage support-related tasks and operational follow-ups from a clean dashboard interface. The project focuses on practical workflow organization, quick access to live actions, and a smooth frontend experience.",
    stack: ["Next.js", "React", "JavaScript"],
    category: "Frontend",
    status: "Live",
    liveUrl: "https://supporting-manager.vercel.app/",
    featured: true,
    imageBg: "from-cyan-600 via-blue-700 to-slate-900",
    imageUrl: "/projects/supporting-manager.webp",
    keyFeatures: [
      "Support task and workflow focused dashboard experience",
      "Responsive frontend interface optimized for everyday use",
      "Live deployment hosted on Vercel",
      "Clean project structure ready for future feature expansion"
    ]
  },
  {
    id: "fruits-shop",
    title: "Fruits Shop",
    tagline: "Fresh Fruits E-Commerce Website",
    description: "Live fruit shop storefront with product browsing, polished UI, and mobile-friendly shopping experience.",
    fullDescription: "Fruits Shop is a modern e-commerce frontend for browsing fresh fruit products through a simple, responsive shopping interface. It is designed around product discovery, visual presentation, and fast access from mobile and desktop browsers.",
    stack: ["Next.js", "React", "JavaScript"],
    category: "E-Commerce",
    status: "Live",
    liveUrl: "https://fruits-shop-iota.vercel.app/",
    featured: true,
    imageBg: "from-lime-600 via-emerald-700 to-teal-900",
    imageUrl: "/projects/fruits-shop.webp",
    keyFeatures: [
      "Product-focused storefront layout for fruit items",
      "Responsive shopping UI for mobile and desktop screens",
      "Fast static deployment using Vercel",
      "Ready for product image cards and catalog expansion"
    ]
  },
  {
    id: "nextgen",
    title: "NEXTGen",
    tagline: "A Digital E-Commerce Website",
    description: "Enterprise digital store platform engineered with Django REST Framework backend and Next.js modern frontend.",
    fullDescription: "NEXTGen is a modern digital marketplace designed for selling software, digital subscriptions, and online assets. Built with a robust Django REST Framework backend connected to a PostgreSQL relational database, it features automated checkout processing, JWT authorization, rate-limiting API security, and an ultra-fast NextJS client interface.",
    stack: ["Django DRF", "PostgreSQL", "NextJS"],
    category: "E-Commerce",
    status: "Private",
    featured: true,
    imageBg: "from-blue-600 via-indigo-700 to-purple-800",
    keyFeatures: [
      "RESTful API architecture built with Django REST Framework",
      "PostgreSQL database with complex relational schemas & indexing",
      "Next.js client with high performance and instant page updates",
      "Secure payment workflow & JWT authentication"
    ]
  },
  {
    id: "mailblast",
    title: "MailBlast",
    tagline: "Unlimited Email Sending Desktop App & Website",
    description: "High-throughput bulk email broadcasting platform with email queue processing and detailed delivery analytics.",
    fullDescription: "MailBlast allows users and enterprises to manage email marketing campaigns without artificial sending caps. Featuring both a desktop GUI application and web dashboard, it handles queue management, custom HTML email template rendering, subscriber list segmentation, and MongoDB Atlas cloud logging.",
    stack: ["React", "Node.js", "Express", "MongoDB Atlas"],
    category: "Mobile/Desktop",
    status: "Private",
    featured: true,
    imageBg: "from-purple-600 via-pink-700 to-rose-800",
    keyFeatures: [
      "Unlimited batch sending queue with rate distribution",
      "Custom HTML drag-and-drop template editor",
      "MongoDB Atlas real-time campaign logs and open-rate metrics",
      "Multi-account SMTP & API key rotators"
    ]
  },
  {
    id: "movbd",
    title: "MovBD",
    tagline: "Bangladesh's Premier Movie Platform",
    description: "Interactive movie discovery platform with trailer playback, ratings, user reviews, and comprehensive admin dashboard.",
    fullDescription: "MovBD is Bangladesh's top movie hub where film lovers browse high-definition trailers, read verified user reviews, search trending movies, and bookmark watchlists. Includes an administrative control center for film cataloging and content moderation.",
    stack: ["React", "Node.js", "Express", "MongoDB Atlas"],
    category: "Full-Stack",
    status: "Live",
    codeUrl: "https://github.com/2210alphAroni/movbd",
    liveUrl: "https://movbd.vercel.app",
    featured: true,
    imageBg: "from-red-600 via-rose-700 to-amber-800",
    imageUrl: "/projects/movbd.webp",
    keyFeatures: [
      "Real-time movie search & genre filtration engine",
      "Embedded YouTube trailer modal player",
      "User reviews & star rating system with MongoDB backend",
      "Admin panel for publishing upcoming movies and reviews"
    ]
  },
  {
    id: "photography-booking",
    title: "Photography Service Booking System",
    tagline: "Full-stack Booking & Appointment Manager",
    description: "Dedicated scheduling portal connecting professional photographers with clients for package bookings and inquiries.",
    fullDescription: "An end-to-end appointment scheduling solution allowing clients to browse photography portfolios, choose date slots, select event packages (Weddings, Portraits, Corporate), and send direct booking requests. Photographers gain access to an administrative dashboard for appointment management.",
    stack: ["AngularJS", "ASP.NET Core Web API", "Dapper", "SQL Server", "Bootstrap 5"],
    category: "Full-Stack",
    status: "Open Source",
    codeUrl: "https://github.com/2210alphAroni/PSBSProject",
    featured: false,
    imageBg: "from-cyan-600 via-teal-700 to-emerald-800",
    imageUrl: "/projects/photography-booking.webp",
    keyFeatures: [
      "Lightweight Dapper ORM queries for high-speed SQL Server interaction",
      "ASP.NET Core Web API backend with structured endpoint controllers",
      "AngularJS dynamic reactive booking calendar",
      "Inquiry routing and package management workflows"
    ]
  },
  {
    id: "device-zone",
    title: "Device Zone",
    tagline: "E-Commerce Electronics Platform",
    description: "Full-featured online store for gadget enthusiasts with cart management, user accounts, and checkout flow.",
    fullDescription: "Device Zone is a full e-commerce web platform tailored for smartphones, laptops, and accessories. Built with a clean Python/Django backend and custom HTML5/CSS3 frontend, it provides session-based shopping cart persistence, user registration, order history, and product reviews.",
    stack: ["HTML", "CSS", "JavaScript", "Django"],
    category: "E-Commerce",
    status: "Open Source",
    codeUrl: "https://github.com/2210alphAroni/Device-Zone-E-Commerce-Website",
    featured: false,
    imageBg: "from-emerald-600 via-green-700 to-teal-900",
    imageUrl: "/projects/device-zone.webp",
    keyFeatures: [
      "Django ORM relational schema for categories, products, and cart items",
      "Session cart management & instant item counter",
      "Secure user authentication (signup, login, password reset)",
      "Product filtering by brand, price range, and specs"
    ]
  },
  {
    id: "ramadan-tracker",
    title: "Ramadan Tracker",
    tagline: "Islamic Productivity & Prayer Time App",
    description: "Real-time Islamic productivity app with live Sehri/Iftar countdowns, fasting logs, and daily prayer tracking.",
    fullDescription: "Ramadan Tracker helps Muslims optimize their spiritual routine during the holy month of Ramadan. Integrates location-based prayer calculation APIs, Sehri/Iftar live countdown timers, Quran reading progress trackers, and daily good-deed logging.",
    stack: ["Next.js", "Tailwind CSS", "JavaScript"],
    category: "Utility",
    status: "Live",
    codeUrl: "https://github.com/2210alphAroni/Ramadan-App",
    liveUrl: "https://ramadantracker-wcn0.onrender.com/",
    featured: true,
    imageBg: "from-amber-600 via-yellow-600 to-emerald-800",
    imageUrl: "/projects/ramadan-tracker.webp",
    keyFeatures: [
      "Live countdown timer to Sehri and Iftar for major Bangladesh districts",
      "Daily fasting completion status logger with localStorage persistence",
      "Prayer time table with automated notifications",
      "Responsive Islamic dark aesthetic with smooth animation"
    ]
  },
  {
    id: "ticketkati",
    title: "TicketKati",
    tagline: "Bangladesh Bus Ticket System",
    description: "Modern online bus ticket reservation web platform featuring interactive bus seat grid selection and route management.",
    fullDescription: "TicketKati simplifies inter-city travel in Bangladesh by enabling passengers to search bus routes, select exact seat numbers on a visual bus layout, fill passenger details, and receive instant digital tickets.",
    stack: ["React", "Next.js"],
    category: "Frontend",
    status: "Live",
    codeUrl: "https://github.com/2210alphAroni/ticketkati",
    liveUrl: "https://ticketkati.vercel.app/",
    featured: true,
    imageBg: "from-sky-600 via-blue-700 to-indigo-800",
    imageUrl: "/projects/ticketkati.webp",
    keyFeatures: [
      "Interactive 2x2 and 2x1 bus seat layout picker",
      "Dynamic route calculation, pricing, and departure timetables",
      "Passenger seat lock and printable ticket generation",
      "Mobile-optimized touch UI"
    ]
  }
];

export const certificationsAndAchievements: Certification[] = [
  {
    id: "cert-python-django",
    title: "Python (Django)",
    issuer: "ICT Division / Jagannath University (EDGE Program)",
    date: "July 2025",
    details: "80-hour intensive hands-on software development training covering Django framework, REST APIs, database design, and web deployment.",
    badgeType: "Gold"
  },
  {
    id: "cert-english",
    title: "English for Daily Use",
    issuer: "Grameenphone Academy",
    date: "February 2026",
    details: "Professional business communication, technical report writing, and international team collaboration.",
    badgeType: "Green"
  },
  {
    id: "cert-design-ai",
    title: "Design System Thinking with AI",
    issuer: "Grameenphone Academy",
    date: "March 2026",
    details: "Advanced course on applying artificial intelligence workflows in UI/UX design systems, component architecture, and rapid prototyping.",
    badgeType: "Cyan"
  },
  {
    id: "cert-ux-ai",
    title: "UX Design Decision-Making with AI",
    issuer: "Grameenphone Academy",
    date: "March 2026",
    details: "Data-driven UX research methodology, AI-driven accessibility testing, and user-centric decision framework.",
    badgeType: "Purple"
  },
  {
    id: "cert-internship",
    title: "Software Engineering Internship Certificate",
    issuer: "TechStdio.LTD",
    date: "October 2025 – January 2026",
    details: "Completed full-stack software development internship working on AngularJS, .NET Web API, and database solutions.",
    badgeType: "Cyan"
  },
  {
    id: "cert-contests",
    title: "Winner / Participant - Internal Programming Contests",
    issuer: "IUBAT Computer Society",
    date: "2022 – 2025",
    details: "Participated and placed in university competitive programming hackathons focusing on algorithms and problem solving.",
    badgeType: "Gold"
  }
];

export const referenceInfo: Reference = {
  name: "Mohammad Ashraful Islam",
  designation: "Sr. Software Engineer",
  company: "BKash LTD",
  email: "ashraful.py@gmail.com"
};

export const languages = [
  { name: "Bangla", level: "Native", detail: "Fluent in Reading, Writing, and Speaking" },
  { name: "English", level: "Fluent", detail: "Fluent in Reading, Writing, and Speaking" },
  { name: "Hindi/Urdu", level: "Intermediate", detail: "" }
];
