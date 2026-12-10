// About is based on the supplied profile and CV. Other sections retain editable draft copy.
export const aboutParagraphs = [
  "I'm a second-year Data Science & AI student at Technological University Dublin, based in Dublin, Ireland. My interests lie in data analytics and software development: understanding what data can tell us and building applications that solve practical problems.",
  'I work mainly with Python and SQL, using databases such as PostgreSQL and SQLite to organise, analyse and visualise data. My projects include a Smart Inventory System with interactive dashboards for exploring retail sales and stock levels, and a Study Tracker that uses Pandas and Matplotlib to explore patterns in study habits, productivity and sleep.',
  'During an international QA internship at Visma Tech in Porto, Portugal, I carried out manual functional and regression testing of a corporate planning application, reported defects and verified fixes while working with a multidisciplinary team. That experience strengthened my interest in software quality and the care that goes into building reliable applications.',
  'I also joined the MongoDB Student Builder Day hackathon as a QA tester on TWorkspace, carrying out functional and usability testing and suggesting improvements to the user experience. Our team delivered and deployed a MongoDB-powered application within five hours and achieved a top-eight placement.',
  "I'm looking for internship opportunities in Data Analytics and Software Development where I can contribute my skills, learn from experienced colleagues and work on real-world challenges. I enjoy collaborative projects that bring together analytical thinking, clear communication and practical problem-solving.",
]

export const skillGroups = [
  { title: 'Programming', items: ['Python', 'SQL', 'Java', 'C', 'JavaScript'] },
  { title: 'Data & analysis', items: ['Pandas', 'PostgreSQL', 'Excel', 'Orange Data Mining'] },
  { title: 'Web development', items: ['HTML', 'CSS', 'JavaScript', 'PHP'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'DBeaver'] },
]

export const projects = [
  {
    title: 'TWorkspace',
    topics: ['Web', 'Hackathon'],
    category: 'Collaborative application · Hackathon',
    description:
      'A temporary collaborative workspace developed during a MongoDB hackathon. The project explores how shared workspaces can help people work together in one place.',
    technologies: ['Next.js', 'React', 'MongoDB'],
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
