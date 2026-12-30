export const profile = {
  name: "Nandhini R.",
  fullName: "Nandhini Raja",
  role: "Aspiring Data Analyst | AI & DS Student",
  tagline: "Turning Data Into Meaningful Insights.",
  intro:
    "I'm a B.Tech Artificial Intelligence and Data Science student passionate about uncovering patterns in complex datasets, crafting clear visual narratives, and building practical AI-driven solutions.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "nandhiraja@gmail.com",
  phone: "+91 6383919491",
  rawPhone: "6383919491",
  linkedIn: "https://www.linkedin.com/in/nandhini-raja-b5049a375/",
  availability: "Open to Data Analytics & AI Internships",
};

export const aboutHighlights = [
  {
    number: "01",
    title: "Data Analytics",
    description:
      "Cleaning, querying, and modeling structured datasets with SQL, Python, Excel, and Power BI to surface actionable decisions.",
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description:
      "Designing predictive models and computer-vision pipelines using Scikit-learn, TensorFlow, OpenCV, and MediaPipe.",
  },
  {
    number: "03",
    title: "Full-Stack & Cloud",
    description:
      "Connecting analytical backends to clean web interfaces with Flask, FastAPI, MySQL, and cloud foundations on AWS & GCP.",
  },
];

export const educationList = [
  {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "Kathir College of Engineering",
    location: "Coimbatore, Tamil Nadu, India",
    period: "2024 – 2028",
    status: "Currently Pursuing",
    description:
      "Building a strong foundation in statistical analysis, machine learning algorithms, database management systems, and software engineering.",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Machine Learning Foundations",
      "Probability & Statistics",
      "Python & Object-Oriented Programming",
      "Cloud Computing",
    ],
  },
];

export const skillGroups = [
  {
    category: "Data Analytics",
    code: "01",
    skills: [
      { name: "Excel & Pivot Tables", level: 90 },
      { name: "SQL / MySQL", level: 88 },
      { name: "Pandas & NumPy", level: 86 },
      { name: "Power BI", level: 84 },
      { name: "Data Visualization", level: 88 },
    ],
  },
  {
    category: "Programming",
    code: "02",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 78 },
      { name: "C", level: 76 },
      { name: "HTML & CSS", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    category: "AI & Machine Learning",
    code: "03",
    skills: [
      { name: "Machine Learning", level: 85 },
      { name: "Deep Learning", level: 78 },
      { name: "TensorFlow", level: 76 },
      { name: "OpenCV & MediaPipe", level: 80 },
      { name: "Scikit-learn", level: 84 },
    ],
  },
  {
    category: "Tools & Cloud",
    code: "04",
    skills: [
      { name: "GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "AWS", level: 75 },
      { name: "Google Cloud", level: 75 },
    ],
  },
];

export const experiences = [
  {
    id: "exp-1",
    index: "01",
    role: "AWS Cloud Computing Internship",
    organization: "NASSCOM FutureSkills Prime & SmartBridge",
    type: "Cloud & Infrastructure",
    summary:
      "Gained hands-on exposure to core AWS cloud services, scalable architecture fundamentals, and cloud deployment workflows.",
    highlights: ["AWS Core Services", "Cloud Architecture", "Deployment Labs"],
  },
  {
    id: "exp-2",
    index: "02",
    role: "Full Stack Developer Intern",
    organization: "LITZ Tech",
    type: "Web Engineering",
    summary:
      "Built responsive web interfaces and integrated backend logic with relational databases for end-to-end application features.",
    highlights: ["Frontend UI", "Backend Integration", "Database Design"],
  },
  {
    id: "exp-3",
    index: "03",
    role: "Python Programming Intern",
    organization: "CodeAlpha",
    type: "Software & Automation",
    summary:
      "Developed modular Python scripts and problem-solving utilities focusing on clean logic, data handling, and code structure.",
    highlights: ["Python Scripting", "Data Handling", "Algorithmic Logic"],
  },
];

export const projects = [
  {
    id: "skill-gap",
    number: "01",
    category: "AI & ML",
    name: "AI Student Skill Gap Analyzer",
    tagline: "Resume-to-role intelligence engine",
    description:
      "An AI-powered system that analyzes a student's resume, extracts technical skills, and compares them with target job requirements to pinpoint missing competencies.",
    problem:
      "Students often struggle to objectively measure how their current resume aligns with real-world industry role descriptions.",
    solution:
      "Built an NLP-assisted extraction and comparison pipeline that maps resume skills against role benchmarks and visualizes prioritized learning gaps.",
    features: [
      "Automated resume skill extraction",
      "Role requirement gap comparison",
      "Interactive learning-gap visualization",
    ],
    technologies: ["Python", "NLP", "Machine Learning", "React", "FastAPI"],
    accent: "violet",
  },
  {
    id: "profit-shield",
    number: "02",
    category: "Data Analytics",
    name: "Profit Shield — Business Loss Prediction",
    tagline: "Early-warning customer churn & risk ML",
    description:
      "A machine learning early-warning system that evaluates customer behavior patterns to flag accounts and trends associated with potential business losses.",
    problem:
      "Businesses frequently notice revenue-draining customer behavior only after churn or losses have already occurred.",
    solution:
      "Trained a Random Forest classifier on behavioral metrics and surfaced risk indicators through an interactive Streamlit dashboard.",
    features: [
      "Customer behavior feature engineering",
      "Loss-risk pattern classification",
      "Early-warning indicator dashboard",
    ],
    technologies: ["Python", "Random Forest", "Pandas", "Scikit-learn", "Streamlit"],
    accent: "indigo",
  },
  {
    id: "sales-dashboard",
    number: "03",
    category: "Data Analytics",
    name: "Sales Analytics Dashboard",
    tagline: "Interactive KPI & revenue storytelling",
    description:
      "An interactive analytics dashboard transforming raw sales records into clear regional, product, and time-series business insights.",
    problem:
      "Raw transactional spreadsheets make it difficult for stakeholders to spot seasonal trends, top performers, and margin dips quickly.",
    solution:
      "Structured pivot models and dynamic Power BI visualizations enabling instant slice-and-dice revenue exploration.",
    features: [
      "Executive KPI & revenue summaries",
      "Pivot-table trend exploration",
      "Category & regional comparisons",
    ],
    technologies: ["Power BI", "Excel", "Data Visualization", "Pivot Tables"],
    accent: "violet",
  },
  {
    id: "ecommerce",
    number: "04",
    category: "Full Stack",
    name: "E-Commerce Web Application",
    tagline: "Database-backed storefront experience",
    description:
      "A full-stack e-commerce web application featuring product catalog browsing, interactive cart flows, and MySQL database integration.",
    problem:
      "Delivering a smooth shopping experience requires synchronized frontend interactions backed by reliable relational data.",
    solution:
      "Engineered a Flask backend connected to MySQL with a responsive HTML/CSS/JavaScript storefront.",
    features: [
      "Dynamic product browsing & filtering",
      "User session & cart interaction",
      "MySQL backend data persistence",
    ],
    technologies: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
    accent: "fuchsia",
  },
];

export const certifications = [
  {
    provider: "NPTEL",
    name: "Data Analytics with Python",
    tag: "Data Analytics",
  },
  {
    provider: "Tata Forage",
    name: "GenAI Powered Data Analytics Job Simulation",
    tag: "GenAI & Analytics",
  },
  {
    provider: "Google Cloud Skills Boost",
    name: "Introduction to Generative AI",
    tag: "Cloud & GenAI",
  },
  {
    provider: "Infosys Springboard",
    name: "Machine Learning",
    tag: "AI & ML",
  },
  {
    provider: "Infosys Springboard",
    name: "Data Science with Python",
    tag: "Data Science",
  },
  {
    provider: "Infosys Springboard",
    name: "Computer Networks",
    tag: "Core CS",
  },
];
