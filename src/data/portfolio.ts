// About and Tech Stack are based on the supplied profile, CV and project repositories.
// Projects and Experience retain editable draft copy.
export const aboutParagraphs = [
  "I'm a second-year Data Science & AI student at Technological University Dublin, based in Dublin, Ireland. My interests lie in data analytics and software development: understanding what data can tell us and building applications that solve practical problems.",
  'I work mainly with Python and SQL, using databases such as PostgreSQL and SQLite to organise, analyse and visualise data. My projects include a Smart Inventory System with interactive dashboards for exploring retail sales and stock levels, and a Study Tracker that uses Pandas and Matplotlib to explore patterns in study habits, productivity and sleep.',
  'During an international QA internship at Visma Tech in Porto, Portugal, I carried out manual functional and regression testing of a corporate planning application, reported defects and verified fixes while working with a multidisciplinary team. That experience strengthened my interest in software quality and the care that goes into building reliable applications.',
  'I also joined the MongoDB Student Builder Day hackathon as a QA tester on TWorkspace, carrying out functional and usability testing and suggesting improvements to the user experience. Our team delivered and deployed a MongoDB-powered application within five hours and achieved a top-eight placement.',
  "I'm looking for internship opportunities in Data Analytics and Software Development where I can contribute my skills, learn from experienced colleagues and work on real-world challenges. I enjoy collaborative projects that bring together analytical thinking, clear communication and practical problem-solving.",
]

export const skillGroups = [
  {
    title: 'Python development',
    items: ['Python', 'Object-oriented programming', 'Tkinter'],
  },
  {
    title: 'Data analysis',
    items: ['Pandas', 'NumPy', 'Data cleaning', 'Aggregation'],
  },
  {
    title: 'Databases & SQL',
    items: ['SQL', 'PostgreSQL', 'SQLite', 'Psycopg2'],
  },
  {
    title: 'Visualisation & dashboards',
    items: ['Streamlit', 'Plotly', 'Matplotlib'],
  },
  {
    title: 'Testing & quality',
    items: ['pytest', 'Unit & integration testing', 'Mocking', 'Manual testing'],
  },

  {
    title: 'Tools & workflow',
    items: ['Git', 'Jupyter Notebook', 'DBeaver'],
  },
]

type Project = {
  title: string
  topics: string[]
  category: string
  description: string
  highlights?: string[]
  technologies: string[]
  github: string
  screenshot?: { src: string; alt: string; kind?: 'illustration' }
  screenshots?: { src: string; alt: string }[]
}

export const projects: Project[] = [
  {
    title: 'Smart Inventory & Supply Chain Management System',
    topics: ['Data Analytics'],
    category: 'Personal Project',
    description:
      'I built a Python and PostgreSQL application to explore retail sales and inventory needs. Interactive dashboards reveal stockout risks and provide configurable replenishment recommendations, supported by data validation and automated tests.',
    highlights: ['73,100 retail records', '5 stores', '20 products'],
    technologies: [
      'Python',
      'PostgreSQL',
      'SQL',
      'Pandas',
      'NumPy',
      'Streamlit',
      'Plotly',
      'pytest',
    ],
    github: 'https://github.com/Askada21/Smart_Inventory_System',
    screenshot: {
      src: 'assets/projects/smart-inventory.png',
      alt: 'Sales Analytics dashboard with revenue metrics and a monthly revenue chart',
    },
  },
  {
    title: 'Personal Study Tracker',
    topics: ['Data Analytics'],
    category: 'Academic project',
    description:
      'I built a desktop app to turn my daily study records into insights about study time, productivity and sleep. It brings together a Tkinter dashboard, SQL reports and eight analyses, with filters and a form for recording new sessions.',
    technologies: ['Python', 'SQLite', 'Pandas', 'Matplotlib', 'Tkinter'],
    github: 'https://github.com/Askada21/Study_Tracker',
    screenshot: {
      src: 'assets/projects/study-tracker-dashboard.png',
      alt: 'Study Tracker dashboard with session statistics and a subject study-hours chart',
    },
    screenshots: [
      {
        src: 'assets/projects/study-tracker-dashboard.png',
        alt: 'Study Tracker dashboard with study statistics and subject hours',
      },
      {
        src: 'assets/projects/study-tracker-records.png',
        alt: 'Study Records with filters and recorded study sessions',
      },
      {
        src: 'assets/projects/study-tracker-sql.png',
        alt: 'SQL Queries with total study hours by subject',
      },
      {
        src: 'assets/projects/study-tracker-analytics.png',
        alt: 'Analytics showing productivity by location',
      },
      {
        src: 'assets/projects/study-tracker-add-record.png',
        alt: 'Add Record form for entering a study session',
      },
    ],
  },
  {
    title: 'Huawei TechArena 2026 | Machine Learning-Based Click Prediction',
    topics: ['Machine Learning', 'Hackathon'],
    category: 'Hackathon',
    description:
      'As part of a seven-person team, I worked on recommendation click prediction for Huawei TechArena. We explored LightGBM, user–item history and ensembles, evaluating experiments with temporal validation and ROC AUC; we did not advance beyond Phase 1.',
    highlights: ['6.8M+ training rows', '7-person team'],
    technologies: [
      'Python',
      'LightGBM',
      'Feature engineering',
      'Matrix factorisation',
      'Ensembling',
    ],
    github: 'https://github.com/Askada21/Huawei_Hackathon',
  },
  {
    title: 'TWorkspace | MongoDB Student Builder Day Hackathon',
    topics: ['Hackathon'],
    category: 'Hackathon',
    description:
      'I tested a collaborative MongoDB-powered workspace, reporting functional defects and recommending usability improvements. Our team delivered and deployed the application during a five-hour hackathon, earning a top-eight placement.',
    highlights: ['Built in 5 hours', 'Top-eight team placement'],
    technologies: ['Next.js', 'React', 'MongoDB', 'MongoDB Atlas Search', 'Vector Search'],
    github: 'https://github.com/Askada21/mongo',
    screenshot: {
      src: 'assets/projects/tworkspace.jpg',
      alt: 'TWorkspace landing page with create workspace and join by PIN forms',
    },
    screenshots: [
      {
        src: 'assets/projects/tworkspace.jpg',
        alt: 'TWorkspace landing page with create workspace and join by PIN forms',
      },
      {
        src: 'assets/projects/tworkspace-room.png',
        alt: 'TWorkspace room showing shared files, a document preview and team chat',
      },
    ],
  },
  {
    title: 'Book Reservation System',
    topics: ['Web'],
    category: 'Academic project',
    description:
      'I built a PHP and MySQL library application where readers can find books and manage reservations. It combines searchable listings and personal reservations with login, password hashing and prepared database statements.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XAMPP'],
    github: 'https://github.com/Askada21/Book_Reservation_System-',
    screenshot: {
      src: 'assets/projects/book-reservation.png',
      alt: 'Book Reservation System home page with search and an illustrated bookshelf',
    },
    screenshots: [
      {
        src: 'assets/projects/book-reservation.png',
        alt: 'Book Reservation System home page with search and an illustrated bookshelf',
      },
      { src: 'assets/projects/book-login.png', alt: 'Book Reservation System login page' },
      {
        src: 'assets/projects/book-registration.png',
        alt: 'Book Reservation System account registration form',
      },
      {
        src: 'assets/projects/book-search.png',
        alt: 'Book catalogue with category filters, search and available books',
      },
      {
        src: 'assets/projects/book-reservations.png',
        alt: 'Personal reservations page showing reserved books and cancellation controls',
      },
    ],
  },
]
export const experience = [
  {
    period: 'Currently studying',
    title: 'BSc (Hons) Data Science & AI',
    organization: 'Technological University Dublin',
    description: 'GPA: 3.6/4.0',
  },
  {
    period: '2024',
    title: 'QA Internship',
    organization: 'Visma Tech, Porto, Portugal',
    description:
      'Gained practical experience in software testing and quality assurance, learning how careful testing supports reliable applications and development workflows.',
  },
]

export const certifications = [
  {
    title: 'INSIDE LVMH Certificate',
    issuer: 'LVMH',
    date: 'December 2026',
    description:
      'Completed the INSIDE LVMH programme covering the luxury industry, luxury and society, operations and supply chain, and retail and client experience. Explored how data analytics, AI and digital innovation can support business operations, supply chains and customer experience, connecting my technical studies with sustainability and business strategy.',
    image: {
      src: 'assets/certificates/lvmh-certificate.png',
      alt: 'INSIDE LVMH certificate awarded to Daria Osypova, specialising in Operations and Supply Chain, Retail and Client Experience',
      kind: 'certificate' as const,
    },
  },
]
