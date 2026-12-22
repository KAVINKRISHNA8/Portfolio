export const personalInfo = {
  name: "Kavinkrishna MS",
  role: "Full-Stack Software Engineer & Backend Specialist",
  tagline: "Building scalable enterprise microservices with Java & Spring Boot alongside modern reactive web apps in React.",
  bio: "Computer Science Engineering student at Karpagam College of Engineering specializing in enterprise full-stack development. I architect resilient backend microservices, implement bulletproof JWT/RBAC security pipelines, and build reactive, data-dense interfaces with React 19.",
  college: "Karpagam College of Engineering",
  cgpa: "7.5 / 10 CGPA",
  degree: "B.E. Computer Science and Engineering",
  timeline: "Sep 2024 – Sep 2028",
  location: "Coimbatore, Tamil Nadu, India",
  email: "kavinkrishna2007@email.com",
  github: "https://github.com/KAVINKRISHNA8",
  githubHandle: "KAVINKRISHNA8",
  linkedin: "https://www.linkedin.com/in/kavin-krishna-5619b4420/",
  leetcode: "https://leetcode.com/u/KAVINKRISHNA-MS/",
  leetcodeHandle: "KAVINKRISHNA-MS",
  availableForHire: true,
};

export const leetcodeStats = {
  username: "KAVINKRISHNA-MS",
  profileUrl: "https://leetcode.com/u/KAVINKRISHNA-MS/",
  solved: "255+",
  acceptanceRate: "60.08%",
};

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];

export const focusPillars = [
  {
    title: "Backend & Microservices",
    description: "Spring Boot 3, REST APIs, Microservices architecture, Spring Data JPA & Hibernate",
    icon: "Server"
  },
  {
    title: "Modern Frontend",
    description: "React.js (18 & 19), Vite, Tailwind CSS, Recharts analytics, and Leaflet maps",
    icon: "Layout"
  },
  {
    title: "Security & Access Control",
    description: "JWT Token-based Authentication, Role-Based Access Control (RBAC), and HTTPS best practices",
    icon: "ShieldCheck"
  },
  {
    title: "Distributed Data & DevOps",
    description: "Docker & Docker Compose containerization, MySQL, MongoDB, Hadoop HDFS, and Linux systems",
    icon: "Database"
  }
];

export const architectureMetrics = [
  { label: "Microservices Architected", value: "9+", detail: "Real-time AGMARKNET Sync" },
  { label: "Enterprise Modules", value: "4", detail: "HRMS Shift, Payroll & Claims" },
  { label: "Containerization", value: "100%", detail: "Docker & Docker Compose" },
  { label: "Security Layer", value: "JWT + RBAC", detail: "Stateless Authorization" },
  { label: "LeetCode", value: "255+", detail: "60.08% Acceptance Rate" }
];

export const skillCategories = [
  {
    title: "Backend & Systems",
    icon: "Server",
    skills: ["Java 17", "Spring Boot 3", "Microservices", "REST APIs", "Spring Data JPA", "Hibernate"]
  },
  {
    title: "Frontend Engineering",
    icon: "Layout",
    skills: ["React.js (18 & 19)", "Vite", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3"]
  },
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: ["Java", "JavaScript", "SQL"]
  },
  {
    title: "Databases & Storage",
    icon: "Database",
    skills: ["MySQL", "Oracle SQL", "MongoDB"]
  },
  {
    title: "Security & Authentication",
    icon: "Shield",
    skills: ["JWT Authentication", "Role-Based Access Control (RBAC)", "Network Security", "Cryptography"]
  },
  {
    title: "Big Data & Distributed Tools",
    icon: "Cpu",
    skills: ["Hadoop", "HDFS", "YARN", "MapReduce"]
  },
  {
    title: "Core Computer Science",
    icon: "BookOpen",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming (OOP)", "DBMS", "Operating Systems", "Computer Networks"]
  },
  {
    title: "DevOps & Developer Tools",
    icon: "Terminal",
    skills: ["Docker", "Docker Compose", "Git & GitHub", "Maven", "Linux", "VS Code", "Spring Tool Suite (STS)"]
  }
];

export const projects = [
  {
    id: "codesquad-tracker",
    title: "CodeSquad - Competitive Coding Streak & Batch Progress Tracker",
    subtitle: "Automated LeetCode/GFG Sync, Role-Based Batches & Real-Time Alerts",
    year: "2026",
    badge: "Full-Stack Web App",
    description: "A collaborative competitive programming tracker that unifies LeetCode and GeeksforGeeks progress with automated submission syncing, role-based Batch & Group management, daily problem assignments, and deadline alerts.",
    keyPoints: [
      "Built automated LeetCode & GeeksforGeeks profile syncing with per-problem completion matching, 84-day consistency heatmaps, and General + per-Batch leaderboards.",
      "Implemented 3-tier Role-Based Access Control (Admin, Officer, User) featuring email-verified Officer approvals, shareable invite links, and Batch-scoped visibility isolation.",
      "Engineered per-Batch daily problem assignment workflows, Batch-wise analytics dashboards, and configurable deadline/webhook alerts (Discord/Slack & browser chimes).",
      "Deployed a dual-runtime architecture supporting local Express persistence and serverless Netlify Functions backed by Netlify Blobs."
    ],
    techStack: ["React 18", "Vite", "Tailwind CSS", "Node.js", "Express", "Netlify Functions", "Netlify Blobs", "Recharts", "REST APIs"],
    githubUrl: "https://github.com/KAVINKRISHNA8/codesquad",
    liveUrl: "https://codesquad-v2-production.up.railway.app/"
  },
  {
    id: "smart-retail-platform",
    title: "Smart Retail Price Monitoring & Consumer Fairness Platform",
    subtitle: "Real-Time Commodity Intelligence & Predictive Analytics Platform",
    year: "2026",
    badge: "Enterprise Microservices",
    description: "An advanced market intelligence platform built with a 9-microservice architecture to ingest, synchronize, and analyze agricultural commodity pricing from the AGMARKNET exchange in real-time.",
    keyPoints: [
      "Architected 9 independent Spring Boot microservices handling high-throughput price verification and synchronization.",
      "Developed AI-based fairness scoring and regression algorithms for forecasting regional commodity price trends.",
      "Implemented automated CRON pipelines for real-time price spike anomaly detection and notification dispatch.",
      "Crafted an interactive React 19 analytics dashboard integrating Leaflet geo-spatial maps and Recharts visual metrics."
    ],
    techStack: ["Java 17", "Spring Boot 3", "React 19", "Microservices", "JWT", "MySQL", "Leaflet Maps", "Recharts", "CRON"],
    githubUrl: "https://github.com/KAVINKRISHNA8",
    liveUrl: "#contact"
  },
  {
    id: "dayflow-hrms",
    title: "Dayflow HRMS - Full-Stack Enterprise HR System",
    subtitle: "Developed for the Odoo Hackathon 2026",
    year: "2026",
    badge: "Odoo Hackathon Project",
    description: "A comprehensive enterprise Human Resource Management System engineered to streamline complex workforce operations, multi-tier approvals, and automated compensation workflows.",
    keyPoints: [
      "Engineered end-to-end HR modules: Shift Rostering, Employee Leave Management, Expense Reimbursements, and Automated Payroll.",
      "Enforced granular Role-Based Access Control (RBAC) with secure stateless JWT tokens across all REST endpoints.",
      "Containerized backend, frontend, and database micro-services using Docker & Docker Compose for rapid, zero-drift local and cloud staging.",
      "Built clean, responsive React 18 user interfaces with intuitive self-service portals for employees and HR administrators."
    ],
    techStack: ["Java 17", "Spring Boot 3", "React 18", "Docker", "Docker Compose", "JWT", "REST APIs", "MySQL"],
    githubUrl: "https://github.com/KAVINKRISHNA8",
    liveUrl: "#contact"
  },
  {
    id: "human-detector-faces",
    title: "Human Detector & Named Face Recognition System",
    subtitle: "Real-Time Detection, Recognition & Desktop Monitoring (v5.0)",
    year: "2026",
    badge: "Computer Vision / AI",
    description: "A Python desktop application combining YOLOv8s person detection with DeepFace Facenet512 facial recognition for real-time webcam and video-file monitoring, named alerts, and persistent logging.",
    keyPoints: [
      "Integrated YOLOv8s (ultralytics) with DeepFace Facenet512 and SSD face detection using cosine similarity matching (0.35 threshold) and sticky multi-frame label smoothing.",
      "Built a custom Tkinter monitoring UI with live webcam and video file support, multi-sample person registration (camera capture or image upload), FPS/count telemetry, and keyboard shortcuts.",
      "Implemented MySQL persistence (mysql-connector-python) with automatic JSON fallback logging when offline and one-click CSV export.",
      "Added threaded async recognition and logging, face-size/edge accuracy guards, and automated first-seen session screenshots."
    ],
    techStack: ["Python", "YOLOv8s", "DeepFace", "Facenet512", "OpenCV", "Tkinter", "MySQL", "JSON / CSV"],
    githubUrl: "https://github.com/KAVINKRISHNA8/human_detector_faces",
    liveUrl: "#contact"
  }
];

export const certifications = [
  {
    title: "SQL Associate",
    issuer: "DataCamp",
    year: "2026",
    issuedDate: "December 2, 2026",
    credentialId: "SQA0013088200147",
    category: "Database",
    badge: "Certification",
    description: "Official DataCamp SQL Associate certification awarded to Kavin Krishna M S on December 2, 2026.",
    pdfUrl: "/certificates/SQA0013088200147.pdf",
    downloadName: "DataCamp-SQL-Associate-SQA0013088200147.pdf"
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Simplilearn SkillUP",
    year: "2026",
    issuedDate: "March 17, 2026",
    credentialId: "9970589",
    category: "AI",
    badge: "Course Certificate",
    description: "Successfully completed the Introduction to Artificial Intelligence online course on Simplilearn SkillUP.",
    pdfUrl: "/certificates/simplilearn-intro-to-ai.pdf",
    downloadName: "Simplilearn-Intro-to-AI-9970589.pdf"
  },
  {
    title: "Dayflow HRMS | Odoo Hackathon",
    issuer: "Odoo Hackathon",
    year: "2026",
    category: "Hackathon",
    badge: "Hackathon Entry",
    description: "Designed, engineered, and pitched the Dayflow full-stack enterprise HRMS platform under rapid competition deadlines."
  },
  {
    title: "Java Training",
    issuer: "EduPyramids, SINE, IIT Bombay (Spoken Tutorial)",
    year: "2025",
    issuedDate: "November 21, 2025",
    credentialId: "4080148BRF",
    category: "Programming",
    badge: "Credits: 4 • 67.50%",
    description: "Completed the Spoken Tutorial Java Training and passed the remotely conducted IIT Bombay online exam at Karpagam College of Engineering (4 credits, score 67.50%).",
    pdfUrl: "/certificates/iit-bombay-java-training.pdf",
    downloadName: "IIT-Bombay-Java-Training-4080148BRF.pdf"
  },
  {
    title: "Mobile Application Development with Flutter",
    issuer: "Kongu Engineering College",
    location: "Perundurai, Erode",
    year: "2025",
    issuedDate: "October 25, 2025",
    category: "Mobile Systems",
    badge: "Workshop",
    description: "Attended the National-Level Workshop on Mobile Application Development with Flutter organized by the Department of IT in association with IIPC and Centre of Excellence in Data Science.",
    pdfUrl: "/certificates/kongu-flutter-workshop.pdf",
    downloadName: "Kongu-Flutter-Workshop-2025.pdf"
  },
  {
    title: "Microsoft Learn: Cybersecurity Fundamentals",
    issuer: "Microsoft Learn",
    year: "2025",
    issuedDate: "October 12, 2025",
    category: "Security",
    badge: "4 Modules Verified",
    description: "Completed Microsoft Learn modules covering Cryptography, Device-based Threats & Controls, Network-based Threats & Mitigations, and Authentication & Authorization in Cybersecurity.",
    pdfLinks: [
      {
        label: "Cryptography",
        credentialId: "37n8z8vh",
        pdfUrl: "/certificates/microsoft-learn-cryptography.pdf",
        downloadName: "Microsoft-Learn-Cryptography-37n8z8vh.pdf"
      },
      {
        label: "Device Threats",
        credentialId: "elb4g9sp",
        pdfUrl: "/certificates/microsoft-learn-device-threats.pdf",
        downloadName: "Microsoft-Learn-Device-Threats-elb4g9sp.pdf"
      },
      {
        label: "Network Threats",
        credentialId: "ypza4vpr",
        pdfUrl: "/certificates/microsoft-learn-network-threats.pdf",
        downloadName: "Microsoft-Learn-Network-Threats-ypza4vpr.pdf"
      },
      {
        label: "Auth & Access",
        credentialId: "nmrxqynf",
        pdfUrl: "/certificates/microsoft-learn-auth-cybersecurity.pdf",
        downloadName: "Microsoft-Learn-Auth-Cybersecurity-nmrxqynf.pdf"
      }
    ]
  },
  {
    title: "Write Effective Prompts to Achieve Optimal Results",
    issuer: "Microsoft Learn",
    year: "2025",
    issuedDate: "October 12, 2025",
    credentialId: "vtpqt99m",
    category: "AI",
    badge: "Achievement",
    description: "Completed the Microsoft Learn module on writing effective prompts to achieve optimal results.",
    pdfUrl: "/certificates/microsoft-learn-effective-prompts.pdf",
    downloadName: "Microsoft-Learn-Effective-Prompts-vtpqt99m.pdf"
  },
  {
    title: "Introduction to Prompt Engineering",
    issuer: "Simplilearn SkillUP",
    year: "2025",
    issuedDate: "July 29, 2025",
    credentialId: "8703821",
    category: "AI",
    badge: "Course Certificate",
    description: "Successfully completed the Introduction to Prompt Engineering online course on Simplilearn SkillUP.",
    pdfUrl: "/certificates/simplilearn-prompt-engineering.pdf",
    downloadName: "Simplilearn-Prompt-Engineering-8703821.pdf"
  },
  {
    title: "Data Science Workshop",
    issuer: "Top Engineers - India",
    location: "IIT Madras Research Park, Chennai",
    year: "2025",
    issuedDate: "July 19, 2025",
    category: "Data Science",
    badge: "Hands-on Workshop",
    description: "Participated in the Data Science Workshop conducted by Top Engineers - India at IIT Madras Research Park, Chennai.",
    pdfUrl: "/certificates/top-engineers-data-science-workshop.pdf",
    downloadName: "Top-Engineers-Data-Science-Workshop-2025.pdf"
  },
  {
    title: "Introduction to the Fundamentals of Databases",
    issuer: "Simplilearn SkillUP",
    year: "2025",
    issuedDate: "July 13, 2025",
    credentialId: "8620904",
    category: "Database",
    badge: "Course Certificate",
    description: "Successfully completed the Introduction to the Fundamentals of Databases online course on Simplilearn SkillUP.",
    pdfUrl: "/certificates/simplilearn-fundamentals-of-databases.pdf",
    downloadName: "Simplilearn-Fundamentals-of-Databases-8620904.pdf"
  },
  {
    title: "MongoDB Basics for Students",
    issuer: "MongoDB",
    year: "2025",
    issuedDate: "June 25, 2025",
    credentialId: "S4YHn0e8",
    verifyUrl: "https://www.credly.com/go/S4YHn0e8",
    category: "Database",
    badge: "Credly Badge",
    description: "Earned the official MongoDB Basics for Students skill badge issued by MongoDB and verifiable on Credly.",
    pdfUrl: "/certificates/mongodb-basics-for-students.pdf",
    downloadName: "MongoDB-Basics-for-Students-Badge.pdf"
  },
  {
    title: "HTML Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    year: "2025",
    issuedDate: "March 21, 2025",
    credentialId: "40801485SK",
    category: "Web Development",
    badge: "Credits: 1 • 80.00%",
    description: "Completed the Spoken Tutorial HTML Training and passed the remotely conducted IIT Bombay online exam at Karpagam College of Engineering (1 credit, score 80.00%).",
    pdfUrl: "/certificates/iit-bombay-html-training.pdf",
    downloadName: "IIT-Bombay-HTML-Training-40801485SK.pdf"
  }
];

export const education = [
  {
    degree: "Bachelor of Engineering (B.E.) in Computer Science and Engineering",
    institution: "Karpagam College of Engineering",
    location: "Coimbatore, India",
    period: "Sep 2024 – Sep 2028",
    grade: "CGPA: 7.5 / 10",
    description: "Focusing on enterprise software engineering, Data Structures, Operating Systems, Database Management Systems, and Microservices architecture."
  },
  {
    degree: "Grade 12 (Higher Secondary Certificate - HSC)",
    institution: "SRV BOYZ Higher Secondary School",
    location: "Namakkal, India",
    period: "Jun 2023 – Apr 2024",
    grade: "Completed with distinction",
    description: "Rigorous focus on Mathematics, Physics, Chemistry, and Computer Science foundations."
  }
];
