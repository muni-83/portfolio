/**
 * Centralized portfolio configuration for Puttu Muni Narayana.
 * Edit this single file to update text, links, resume path, skills,
 * experience, projects, education, or contact details.
 */

export const PROFILE = {
  monogram: 'PMN',
  name: 'Puttu Muni Narayana',
  firstName: 'Puttu Muni',
  lastName: 'Narayana',
  roleSummary:
    'AI & Data Science Student | Aspiring Data Scientist | Machine Learning Developer',
  animatedRoles: [
    'AI & Data Science Student',
    'Aspiring Data Scientist',
    'Machine Learning Developer',
  ],
  availabilityBadge: 'Open to Internships & Placements · 2027 Batch',
  heroIntro:
    'I am a passionate Artificial Intelligence and Data Science student interested in Machine Learning, Deep Learning, Computer Vision, and data-driven solutions. I enjoy developing intelligent applications and solving real-world problems using Python and AI technologies.',
  aboutBio:
    'I am pursuing a Bachelor of Technology in Artificial Intelligence and Data Science at N.B.K.R. Institute of Science and Technology (2023–2027). I have internship experience in Artificial Intelligence and Machine Learning and have worked on projects involving driver drowsiness detection and click-through rate prediction. My goal is to build intelligent, data-driven applications that solve real-world problems.',
  avatarImage: './images/profile.jpg',
  // Replace public/Puttu_Muni_Narayana_Resume.pdf with your own uploaded PDF
  // (or change this path to match your DOCX/PDF filename).
  resumeUrl: './Puttu_Muni_Narayana_Resume.pdf',
  resumeFileName: 'Puttu_Muni_Narayana_Resume.pdf',
  location: 'Naidupet',
  email: 'puttumuninarayana@gmail.com',
  phone: '9110759563',
  phoneHref: '+919110759563',
  linkedin: 'https://linkedin.com/in/muni-narayana-puttu-b1891b300',
  github: 'https://github.com/muni-83',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Graduation', value: '2027' },
  { label: 'B.Tech CGPA', value: '7.0' },
  { label: 'SSC Score', value: '98%' },
  { label: 'Internship', value: '8 Weeks' },
];

export const ABOUT_INFO_CARDS = [
  {
    id: 'degree',
    label: 'Degree',
    value: 'B.Tech AI & Data Science',
    icon: 'GraduationCap',
  },
  {
    id: 'college',
    label: 'College',
    value: 'N.B.K.R. Institute of Science and Technology',
    icon: 'Building2',
  },
  {
    id: 'graduation',
    label: 'Graduation',
    value: '2027',
    icon: 'Calendar',
  },
  {
    id: 'cgpa',
    label: 'CGPA',
    value: '7.0',
    icon: 'Award',
  },
  {
    id: 'interest',
    label: 'Career Interest',
    value: 'Data Science and Machine Learning',
    icon: 'Sparkles',
    spanWide: true,
  },
];

export const SKILL_GROUPS = [
  {
    id: 'programming',
    category: 'Programming',
    subtitle: 'Core languages for analysis, modeling, and structured data',
    icon: 'Code2',
    accent: 'from-indigo-500/20 to-blue-500/10',
    barGradient: 'from-indigo-500 to-sky-400',
    skills: [
      {
        name: 'Python',
        focus: 'Primary Language',
        note: 'ML pipelines, scripting, computer vision & data analysis',
        icon: 'Terminal',
      },
      {
        name: 'SQL',
        focus: 'Data Querying',
        note: 'Relational schemas, querying, joins & structured datasets',
        icon: 'Database',
      },
    ],
  },
  {
    id: 'ai-ds',
    category: 'AI & Data Science',
    subtitle: 'Intelligent modeling, experimentation, and pattern discovery',
    icon: 'BrainCircuit',
    accent: 'from-violet-500/20 to-purple-500/10',
    barGradient: 'from-violet-500 to-fuchsia-400',
    skills: [
      {
        name: 'Machine Learning',
        focus: 'Applied Modeling',
        note: 'Classification, prediction workflows & CTR modeling',
        icon: 'LineChart',
      },
      {
        name: 'Deep Learning',
        focus: 'Neural Networks',
        note: 'Vision-oriented models & AI-driven detection tasks',
        icon: 'Cpu',
      },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Libraries',
    subtitle: 'Daily engineering environment for prototyping and vision apps',
    icon: 'Wrench',
    accent: 'from-purple-500/20 to-indigo-500/10',
    barGradient: 'from-purple-500 to-indigo-400',
    skills: [
      {
        name: 'OpenCV',
        focus: 'Computer Vision',
        note: 'Real-time frame processing & driver monitoring cues',
        icon: 'Eye',
      },
      {
        name: 'Google Colab',
        focus: 'Cloud Notebooks',
        note: 'Rapid experimentation and model training workflows',
        icon: 'Cloud',
      },
      {
        name: 'Jupyter Notebook',
        focus: 'Interactive Analysis',
        note: 'Exploratory analysis, notes & iterative prototyping',
        icon: 'BookOpen',
      },
      {
        name: 'Visual Studio Code',
        focus: 'Code Editor',
        note: 'Project development, debugging & web builds',
        icon: 'FileCode2',
      },
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'hexaind-intern',
    badge: 'Internship',
    durationBadge: '8 Weeks',
    position: 'Artificial Intelligence & Machine Learning Intern',
    organization: 'INNOVATE by HEXAIND',
    duration: '20 May 2026 – 15 July 2026',
    description:
      'Completed an 8-week Artificial Intelligence and Machine Learning internship, during which I developed and submitted a machine learning project focused on Click-Through Rate Prediction.',
    deliverable: 'Click-Through Rate Prediction Project',
    tags: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Python'],
  },
];

export const PROJECTS = [
  {
    id: 'driver-drowsiness',
    index: '01',
    title: 'Driver Drowsiness Detection Using AI',
    category: 'Computer Vision · Deep Learning',
    application: 'Road Safety and Driver Monitoring',
    image: './images/project-drowsiness.jpg',
    imageAlt: 'Abstract dark computer-vision driver monitoring HUD illustration',
    shortDescription:
      'An AI-based driver monitoring project designed to identify signs of driver drowsiness and help improve road safety by alerting drivers.',
    overview:
      'Designed as an intelligent driver safety concept that leverages computer vision and deep learning techniques to monitor driver alertness and surface timely alerts when fatigue cues are detected.',
    technologies: ['Python', 'OpenCV', 'AI', 'Deep Learning'],
    highlights: [
      'Focuses on automated monitoring of driver fatigue indicators to support road safety.',
      'Combines OpenCV frame handling with AI and Deep Learning concepts.',
      'Built to explore practical real-time alerting for safer driving assistance.',
    ],
    // Add the exact repository URL here when published to switch the button to "View Code".
    repoUrl: '',
    githubProfileUrl: 'https://github.com/muni-83',
  },
  {
    id: 'ctr-prediction',
    index: '02',
    title: 'Click-Through Rate Prediction with Machine Learning',
    category: 'Machine Learning · Internship Project',
    application: 'Digital Advertising and Campaign Planning',
    image: './images/project-ctr.jpg',
    imageAlt: 'Abstract dark-mode analytics visualization representing click-through rate prediction',
    shortDescription:
      'A machine learning project designed to predict the likelihood of users clicking on online advertisements or links, supporting digital advertising and campaign planning.',
    overview:
      'Developed and submitted during the 8-week AI & Machine Learning internship at INNOVATE by HEXAIND. Applies supervised machine learning and data science workflows to estimate user click probability for online ads and links.',
    technologies: ['Python', 'Machine Learning', 'Data Science'],
    highlights: [
      'Completed and submitted as the capstone deliverable for the INNOVATE by HEXAIND internship.',
      'Models the likelihood of user clicks on online advertisements or links.',
      'Supports data-informed digital advertising and campaign planning decisions.',
    ],
    repoUrl: '',
    githubProfileUrl: 'https://github.com/muni-83',
  },
  {
    id: 'personal-portfolio',
    index: '03',
    title: 'Personal Portfolio',
    category: 'Web Development · UI Design',
    application: 'Personal Branding & Recruiter Showcase',
    image: './images/project-portfolio.jpg',
    imageAlt: 'Sleek dark laptop and smartphone displaying a minimalist developer portfolio layout',
    shortDescription:
      'A responsive personal portfolio website designed to showcase my profile, technical skills, projects, education, and career interests.',
    overview:
      'A modern, dark-themed developer portfolio crafted for internships, campus placements, and entry-level opportunities—highlighting technical skills, internship experience, academic journey, projects, resume access, and contact links.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    architectureNote: 'Enhanced build powered by React, Vite, and Tailwind CSS.',
    highlights: [
      'Responsive dark obsidian, navy, and purple gradient interface across mobile, tablet, and desktop.',
      'Interactive project detail modals, smooth section navigation, and scrollspy indicator.',
      'Integrated resume preview, downloadable PDF resume, and direct contact links.',
    ],
    repoUrl: '',
    githubProfileUrl: 'https://github.com/muni-83',
    isCurrentSite: true,
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'btech',
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: 'N.B.K.R. Institute of Science and Technology',
    period: '2023–2027',
    scoreLabel: 'CGPA: 7.0',
    scorePercent: 70,
    badge: 'Undergraduate · Current',
    note: 'Core focus on Artificial Intelligence, Data Science, Machine Learning, and Deep Learning.',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'Vikram Junior College, Naidupet',
    period: 'Higher Secondary',
    scoreLabel: 'Percentage: 89%',
    scorePercent: 89,
    badge: 'Strong Foundation',
    note: 'Completed higher secondary education with 89% aggregate performance.',
  },
  {
    id: 'ssc',
    degree: 'SSC (10th)',
    institution: 'Z.P. High School, Menakur',
    period: 'Secondary School',
    scoreLabel: 'Percentage: 98%',
    scorePercent: 98,
    badge: 'Top Academic Score',
    note: 'Completed secondary education with an outstanding 98% result.',
  },
];

export const SOFT_SKILLS = [
  {
    name: 'Problem Solving',
    description: 'Breaking down technical challenges into clear, structured steps.',
    icon: 'Puzzle',
  },
  {
    name: 'Quick Learning',
    description: 'Picking up emerging AI frameworks, tools, and concepts efficiently.',
    icon: 'Zap',
  },
  {
    name: 'Teamwork',
    description: 'Collaborating smoothly across group projects and shared goals.',
    icon: 'Users',
  },
  {
    name: 'Communication',
    description: 'Explaining ideas, findings, and project outcomes clearly.',
    icon: 'MessageSquare',
  },
  {
    name: 'Time Management',
    description: 'Balancing coursework, internships, and project deadlines steadily.',
    icon: 'Clock',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
