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
    application:
      'Building modular business logic in Smart Inventory System and a desktop interface for exploring and recording study sessions in Study Tracker.',
  },
  {
    title: 'Data analysis',
    items: ['Pandas', 'NumPy', 'Data cleaning', 'Aggregation'],
    application:
      'Preparing retail data, calculating sales and stock metrics, and exploring patterns in study habits, productivity and sleep.',
  },
  {
    title: 'Databases & SQL',
    items: ['SQL', 'PostgreSQL', 'SQLite', 'Psycopg2'],
    application:
      'Designing relational tables, writing joins and summary queries, and connecting Python applications to databases for inventory and study records.',
  },
  {
    title: 'Visualisation & dashboards',
    items: ['Streamlit', 'Plotly', 'Matplotlib'],
    application:
      'Creating interactive sales and inventory dashboards with Streamlit and Plotly, and study analytics charts with Matplotlib.',
  },
  {
    title: 'Testing & quality',
    items: ['pytest', 'Unit & integration testing', 'Mocking', 'Manual testing'],
    application:
      'Testing inventory logic and database interactions with pytest. Applying functional, regression and usability testing through my QA internship and TWorkspace hackathon role.',
  },

  {
    title: 'Tools & workflow',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'DBeaver', 'VS Code'],
    application:
      'Managing project versions, exploring datasets in notebooks, inspecting PostgreSQL tables and queries, and developing applications in VS Code.',
  },
]

export const projects = [
  {
    title: 'Smart Inventory & Supply Chain Management System',
    topics: ['Data Analytics'],
    category: 'Business analytics · Academic project',
    description:
      'A Python and PostgreSQL application that analyses 73,100 historical retail records across five stores and 20 products. Interactive dashboards explore sales, stock coverage and stockout risk, while configurable replenishment recommendations support inventory planning. Includes data quality validation and automated unit and integration tests.',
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
  },
  {
    title: 'Personal Study Tracker',
    topics: ['Data Analytics'],
    category: 'Data analysis & desktop application · Academic project',
    description:
      'A desktop application that turns my manually recorded study observations into an explorable dataset. Python validates CSV records and loads them into SQLite; Pandas and Matplotlib analyse study time, productivity and sleep. The Tkinter interface includes a dashboard, record filters, SQL reports, eight analyses and a validated form for adding daily observations.',
    technologies: ['Python', 'SQLite', 'SQL', 'Pandas', 'Matplotlib', 'Tkinter'],
    github: 'https://github.com/Askada21/Study_Tracker',
  },
  {
    title: 'Huawei TechArena 2026 — Click Prediction',
    topics: ['Machine Learning', 'Hackathon'],
    category: 'Recommendation systems · Team competition',
    description:
      'Our seven-person student team developed a recommendation click prediction system for Phase 1 of Huawei Ireland TechArena. Working with over 6.8 million training rows, we explored LightGBM baselines, user–item history, matrix factorisation, temporal features and ensembles. We evaluated experiments with temporal validation and ROC AUC; our team did not advance to Phase 2.',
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
    title: 'Book Reservation System',
    topics: ['Web'],
    category: 'Full-stack web application · Academic project',
    description:
      'A PHP and MySQL library application where users can register, log in, search by title, author or category, and reserve or cancel available books. Includes session-based authentication, password hashing, prepared statements and reservation transactions, with a paginated catalogue and a personal reservations page.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XAMPP'],
    github: 'https://github.com/Askada21/Book_Reservation_System-',
  },
  {
    title: 'TWorkspace',
    topics: ['Web', 'Hackathon'],
    category: 'Collaborative application · Hackathon',
    description:
      'A temporary collaborative workspace developed during a MongoDB hackathon. The project explores how shared workspaces can help people work together in one place.',
    technologies: [
      'Next.js',
      'React',
      'MongoDB',
      'MongoDB Atlas Search',
      'Vector Search',
      'Automatic data deletion upon workspace expiration',
    ],
    github: 'https://github.com/Askada21/mongo',
  },
  {
    title: 'Web Development Project',
    topics: ['Web'],
    category: 'Web development · Academic project',
    description:
      'A responsive website built with HTML, CSS and JavaScript. This project gave me practice with page structure, interactive filtering, navigation and form validation.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Askada21/WebDev_Project_RDE',
  },
]

export const experience = [
  {
    period: 'Currently studying',
    title: 'BSc (Hons) Data Science & AI',
    organization: 'Technological University Dublin',
    description:
      'Building a foundation in programming, statistics, databases and artificial intelligence, and applying these ideas through coursework and projects.',
  },
  {
    period: '2026',
    title: 'MongoDB Hackathon',
    organization: 'TWorkspace · Top-8 finalist',
    description:
      'Developed a temporary collaborative workspace as part of a hackathon project, gaining experience turning an idea into a working application under time constraints.',
  },
  {
    period: '2024',
    title: 'QA Internship',
    organization: 'Visma Tech · Porto, Portugal',
    description:
      'Gained practical experience in software testing and quality assurance, learning how careful testing supports reliable applications and development workflows.',
  },
]
