export const profile = {
  name: 'Pamarthi Anil Kumar',
  first: 'Pamarthi',
  last: 'Anil Kumar',
  title: 'Frontend Developer',
  email: 'anilkumarpamarthi380@gmail.com',
  phone: '+91 9652578254',
  phoneHref: 'tel:+919652578254',
  linkedin: 'https://www.linkedin.com/in/anil-kumar-pamarthi-6135483b5',
  photo: '/profile.jpg',
  company: 'Tara First Fintechs Private Limited',
  role: 'Frontend Developer',
  dates: 'May 2025 — Present',
}

export const resume = {
  href: '/ANIL-PAMARTHI-Resume.pdf',
  fileName: 'Pamarthi-Anil-Kumar-Resume.pdf',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  {
    index: '01',
    title: 'Frontend',
    items: [
      ['React.js', 'Functional components, Hooks, and reusable interface patterns'],
      ['JavaScript (ES6+)', 'Async logic, modern syntax, and interactive behavior'],
      ['HTML', 'Semantic structure for the screens I build'],
      ['CSS', 'Responsive layout and visual styling'],
      ['Material UI', 'Theming, layout, and reusable components'],
      ['Redux Toolkit', 'Slices and async thunks for auth, roles, and API state'],
    ],
  },
  {
    index: '02',
    title: 'Backend',
    items: [
      ['Python', 'Backend logic, automation scripts, and API integrations'],
      ['Django', 'ORM, authentication, middleware, admin, and multi-tenant support'],
      ['Django REST Framework', 'Serializers, permissions, pagination, filtering, and validation'],
      ['REST APIs', 'Designing and integrating application endpoints'],
      ['JWT authentication', 'Token-based access for protected API workflows'],
    ],
  },
  {
    index: '03',
    title: 'Data & tools',
    items: [
      ['PostgreSQL', 'Schemas, SQL, and structured application data'],
      ['MySQL', 'Schema design and CRUD-backed integrations'],
      ['Git & GitHub', 'Branching and pull-request workflows'],
      ['Postman', 'API testing and request validation'],
    ],
  },
]

export const projectTechnologies = [
  'Redis',
  'Celery',
  'Docker',
  'Swagger',
  'NLP',
  'Scikit-learn',
]

export const experience = {
  company: 'Tara First Fintechs Private Limited',
  role: 'Frontend Developer',
  dates: 'May 2025 — Present',
  summary:
    'Developed and maintained a responsive web interface for automating business document workflows and user management.',
  technologies: ['React.js', 'Material UI', 'HTML', 'CSS', 'JavaScript', 'REST APIs', 'Postman'],
  contributions: [
    'Built dynamic, responsive interfaces with React.js and Material UI for business workflow automation.',
    'Built and maintained modules for document drafting, registration processes, payroll management, and CA firm operations.',
    'Integrated REST APIs for data fetching, form submission, validation, and real-time data updates.',
    'Tested APIs and validated requests in Postman so backend integration stayed reliable.',
    'Improved the interface with Material UI for a consistent, modern design.',
    'Implemented reusable components to keep the product scalable and faster to extend.',
  ],
}

export const projects = [
  {
    index: '01',
    title: 'Multi-Vendor E-commerce Platform',
    category: 'Full-stack web application',
    summary:
      'A production-ready multi-vendor commerce platform with secure authentication, order management, and REST APIs for vendors and customers.',
    contributions: [
      'Developed scalable REST APIs for authentication, product catalog, cart, orders, payments, and vendor dashboards.',
      'Implemented role-based authorization, JWT authentication, email notifications, and background tasks with Celery and Redis.',
      'Improved performance through database optimization, caching, pagination, and more efficient queries.',
      'Deployed with Docker using environment-based configuration, and documented the API with Swagger.',
    ],
    stack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Redis', 'Celery', 'JWT', 'Docker'],
  },
  {
    index: '02',
    title: 'Language Detection',
    category: 'Machine learning and NLP',
    summary:
      'An NLP-based system that identifies the language of a text input using machine learning and text preprocessing.',
    contributions: [
      'Trained and tested models to classify multiple languages.',
      'Preprocessed text for feature extraction and model optimization.',
      'Enabled real-time language identification for multilingual text.',
    ],
    stack: ['Python', 'NLP', 'Scikit-learn'],
  },
]

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  focus: 'Artificial Intelligence',
  school: 'Sri Vasavi Engineering College',
  dates: '2021 — 2025',
}

export const certificates = [
  { name: 'Python Programming Certification', issuer: 'Udemy' },
  { name: 'JavaScript Essentials', issuer: 'Cisco Networking Academy' },
]

export const softSkills = [
  'Problem-solving and analytical thinking',
  'Communication and teamwork',
  'Adaptable and quick to learn',
  'Leadership and decision-making',
  'Time management and organization',
]

export const languages = ['English', 'Telugu']
