export const portfolioData = {
  personal: {
    firstName: "Lathika",
    lastName: "Baddam",
    fullName: "Lathika Baddam",
    title: "Full-Stack Web Developer | Problem Solver",
    subTitle: "Open-Source Contributor | Building at GSSoC 2026",
    email: "lathikabaddam@gmail.com",
    phone: "+91 6309806203",
    github: "Lathika226",
    linkedin: "lathika-baddam-48aa89313",
    hackerrank: "lathikabaddam",
    location: "Hyderabad, Telangana, India",
    bio: "I'm a final-year student in Hyderabad focused on becoming a Web Developer. I code in JavaScript and React for frontend, and Python/Java for full-stack projects. I solve complex problems—3-star on HackerRank in Python and Problem Solving—and I've shipped multiple projects from idea to deployed product. Currently contributing to open-source at GSSoC 2026. I'm looking for a web developer internship where I can grow and add real value.",
    resumeUrl: "#", // Direct download or link
  },
  competitiveEdge: {
    hackerrank: [
      { badge: "3⭐ Python", desc: "Strong fundamentals in programming and scripting" },
      { badge: "3⭐ Problem Solving", desc: "Proven capability in Data Structures & Algorithms" },
      { badge: "1⭐ Java", desc: "Object-oriented programming and backend fundamentals" }
    ],
    summary: [
      "Not just a web developer who copies code—I actually understand algorithms.",
      "Can solve complex problems—crucial for real development work.",
      "Can learn new languages quickly—Python and Java both represented."
    ]
  },
  gssoc: {
    isActive: true,
    programName: "GirlScript Summer of Code 2026",
    role: "Active Contributor",
    mergedPRs: 12,
    projectsCount: 13, // 13 repositories overall
    rank: "Pull Shark Badge & GSSoC Active Contributor",
    badgeUrl: "https://raw.githubusercontent.com/Lathika226/resume-builder/main/public/favicon.ico",
    profileUrl: "https://gssoc.girlscript.org/profile/29f5ed1d-4ab2-4f71-b00a-1d43643ae88d",
    projectsContributed: ["hertzbeat (Apache)", "prompt-to-production (nasscom)"]
  },
  skills: [
    {
      category: "Core Web Development",
      items: [
        { name: "React (Components, Hooks, Context, State)", level: "Advanced" },
        { name: "JavaScript (ES6+, async/await, events)", level: "Advanced" },
        { name: "HTML5 & CSS3 (Grid, Flexbox, Responsive)", level: "Advanced" },
        { name: "Tailwind CSS (Utility-first frameworks)", level: "Advanced" },
        { name: "Node.js / Express.js (REST APIs, routing)", level: "Intermediate" },
        { name: "Git & GitHub (Version control, PR reviews)", level: "Advanced" }
      ]
    },
    {
      category: "Problem Solving & Backend",
      items: [
        { name: "Python (3⭐ HackerRank scripting, ML)", level: "Advanced" },
        { name: "Data Structures & Algorithms (3⭐ Problem Solving)", level: "Advanced" },
        { name: "Java (1⭐ HackerRank, OOP backend)", level: "Intermediate" },
        { name: "Databases (SQL basics, MySQL, MongoDB)", level: "Intermediate" }
      ]
    },
    {
      category: "Tools & Platforms",
      items: [
        { name: "Vite & Create React App", level: "Advanced" },
        { name: "Vercel Cloud Deployment", level: "Advanced" },
        { name: "Chrome DevTools & Debugging", level: "Advanced" },
        { name: "VS Code & Git Workflows", level: "Advanced" }
      ]
    }
  ],
  projects: [
    {
      id: "resume-builder",
      title: "AI Resume Builder",
      role: "Solo Developer",
      tag: "Web Dev",
      badge: "Digital Heroes Trial",
      description: "A fast, clean resume builder where users input details and instantly see an ATS-optimized, professionally formatted preview.",
      bullets: [
        "Architected state management using React Context API and useReducer, enabling automatic localStorage persistence.",
        "Created an intelligent Scoring Engine that evaluates resume metrics (length, email validity, section completions) to provide real-time optimization advice.",
        "Engineered a PDF download function utilizing html2canvas and jsPDF with offscreen container cloning to eliminate blank exports and rendering artifacts."
      ],
      whyBuilt: "I needed to update my resume multiple times while applying for internships. Existing resume builders were either expensive or cluttered. So I built a simple, free version that does exactly what it needs to.",
      proves: "I identify problems, ship solutions, and deploy to production.",
      tech: ["React", "Tailwind CSS", "jsPDF", "html2canvas", "LocalStorage"],
      github: "https://github.com/Lathika226/resume-builder",
      demo: "http://localhost:3001" // Will run locally or vercel URL
    },
    {
      id: "openplayground",
      title: "OpenPlayground Community Platform",
      role: "Developer",
      tag: "Web Dev",
      badge: "Community Showcase",
      description: "A community-driven platform where developers showcase their projects as interactive cards, designed to enhance discoverability.",
      bullets: [
        "Built a project card grid showcasing project names, descriptions, and technology tags.",
        "Implemented smooth, interactive filter animations to enhance client-side responsiveness and navigation speed.",
        "Created a mobile-first responsive layout to provide a consistent visual interface across all devices."
      ],
      whyBuilt: "Built to provide a clean platform for students and peers to post their side projects, get feedback, and build coding portfolios collaboratively.",
      proves: "I think about user experience, community building, and how features serve real user needs.",
      tech: ["JavaScript", "HTML5", "CSS3", "Interactive Design"],
      github: "https://github.com/Lathika226/OpenPlayground",
      demo: ""
    },
    {
      id: "medimate",
      title: "MediMate Hospital Management System",
      role: "Lead Developer",
      tag: "Web Dev",
      badge: "Full-Stack System",
      description: "A comprehensive digital hospital portal managing patient records, appointments, billing systems, and medical histories.",
      bullets: [
        "Designed separate dashboard user flows for patients, medical practitioners, and administrators to ensure data segregation.",
        "Integrated robust business logic for appointment booking, doctor availability calendars, and invoice generation.",
        "Engineered database relationships to connect patient checkups, prescriptions, and billing info."
      ],
      whyBuilt: "Built to demonstrate full-stack Java development capabilities and understanding how databases model complex real-world workflows.",
      proves: "I can handle full-stack complexity, understand business requirements, and work with databases.",
      tech: ["Java", "OOP", "MySQL Database", "UI Components"],
      github: "https://github.com/Lathika226/MediMate-Your-Digital-Hospital-Management-System",
      demo: ""
    },
    {
      id: "casual-impact",
      title: "Casual Impact Marketing Analysis",
      role: "Analytics Engineer",
      tag: "Data Science",
      badge: "Machine Learning",
      description: "Advanced data analytics project measuring actual marketing impact using causal inference and statistical model predictions.",
      bullets: [
        "Programmed a causal inference engine in Python to distinguish true advertising conversion uplift from mere correlation.",
        "Utilized PyTorch and Pandas to preprocess raw time-series metrics and train predictive models of baseline performance.",
        "Presented results through analytical charts showing treatment effects, establishing statistical significance."
      ],
      whyBuilt: "Designed to explore advanced analytics techniques that help companies budget marketing spend more effectively based on statistical proof.",
      proves: "I can write advanced analytics logic (backed by my 3-star Python rating) and perform deep mathematical reasoning.",
      tech: ["Python", "PyTorch", "Pandas", "Causal Inference", "Statistical Analytics"],
      github: "https://github.com/Lathika226/Casual_Impact_Marketing",
      demo: ""
    },
    {
      id: "tumor-detection",
      title: "CNN Brain Tumor Detection",
      role: "ML Engineer",
      tag: "Data Science",
      badge: "Deep Learning",
      description: "A medical image classification system using Convolutional Neural Networks (CNNs) to detect brain tumors from MRI scans.",
      bullets: [
        "Designed and trained a deep CNN model using PyTorch, tuning hyperparameters to maximize classification accuracy.",
        "Applied data augmentation techniques (scaling, rotation, color jitter) to prevent overfitting on clinical images.",
        "Processed complex spatial matrices to output high-confidence predictions, validating performance with confusion matrices."
      ],
      whyBuilt: "Built to explore computer vision capabilities and study how deep neural networks can assist healthcare professionals in diagnostic tasks.",
      proves: "I can work with advanced machine learning algorithms (backed by my 3-star Problem Solving).",
      tech: ["Python", "PyTorch", "CNNs", "Computer Vision", "MRI Classification"],
      github: "https://github.com/Lathika226/CNN-Based-Brain-Tumor-Dectection",
      demo: ""
    }
  ]
};
