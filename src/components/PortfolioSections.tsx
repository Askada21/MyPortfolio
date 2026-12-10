import { useState, type ReactNode } from 'react'
import { aboutParagraphs, experience, projects, skillGroups } from '../data/portfolio'
import '../styles/sections.css'

function PortfolioSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      className={`portfolio-section section-${id}`}
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
    >
      <div className="section-inner">
        <h2 id={`${id}-title`}>{title}</h2>
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}

const projectTopics = ['All', 'Web', 'Hackathon'] as const

export default function PortfolioSections() {
  const [topic, setTopic] = useState<(typeof projectTopics)[number]>('All')
  const visibleProjects = projects.filter(
    (project) => topic === 'All' || project.topics.includes(topic),
  )

  return (
    <>
      <PortfolioSection id="about" title="About">
        {aboutParagraphs.map((paragraph, index) => (
          <p key={paragraph} className={index === 0 ? 'section-lead' : undefined}>
            {paragraph}
          </p>
        ))}
      </PortfolioSection>

      <PortfolioSection id="tech-stack" title="Tech Stack">
        <p className="section-lead">Python and SQL at the core of my work.</p>
        <p>
          I use these tools to take data from raw records to useful insights: cleaning and storing
          it, exploring patterns, and building applications and dashboards. Here’s how I put them
          into practice across my projects.
        </p>
        <dl className="skills-table">
          {skillGroups.map(({ title, items, application }) => (
            <div className="skill-row" key={title}>
              <dt>{title}</dt>
              <dd>
                <p className="skill-technologies">{items.join(', ')}</p>
                <p className="skill-application">{application}</p>
              </dd>
            </div>
          ))}
        </dl>
        <div className="stack-project-links" aria-label="Explore the data projects on GitHub">
          <a
            className="text-link"
            href="https://github.com/Askada21/Smart_Inventory_System"
            target="_blank"
            rel="noopener noreferrer"
          >
            Smart Inventory System<span className="sr-only"> on GitHub (opens in a new tab)</span>
          </a>
          <a
            className="text-link"
            href="https://github.com/Askada21/Study_Tracker"
            target="_blank"
            rel="noopener noreferrer"
          >
            Study Tracker<span className="sr-only"> on GitHub (opens in a new tab)</span>
          </a>
        </div>
      </PortfolioSection>

      <PortfolioSection id="projects" title="Projects">
        <p className="section-lead">Learning by building.</p>
        <p>
          A selection of academic and hackathon projects that helped me put ideas into practice.
        </p>
        <div className="project-filters" role="group" aria-label="Filter projects by topic">
          {projectTopics.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={topic === item}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="project-count" role="status">
          {topic === 'All' ? 'Showing all' : `Showing ${topic}`} {visibleProjects.length}{' '}
          {visibleProjects.length === 1 ? 'project' : 'projects'}
        </p>
        <div className="project-list">
          {visibleProjects.map((project) => (
            <article className="project-entry" key={project.title}>
              <p className="entry-label">{project.category}</p>
              <div className="project-details">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="technology-list" aria-label="Technologies used">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <a
                  className="text-link"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View {project.title} on GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </PortfolioSection>

      <PortfolioSection id="experience" title="Experience">
        <p className="section-lead">From the classroom to practical experience.</p>
        <div className="experience-list">
          {experience.map((entry) => (
            <article className="experience-entry" key={entry.title}>
              <p className="entry-label">{entry.period}</p>
              <div className="timeline-content">
                <h3>{entry.title}</h3>
                <p className="entry-organization">{entry.organization}</p>
                <ul>
                  <li>{entry.description}</li>
                </ul>
              </div>
            </article>
          ))}
        </div>
      </PortfolioSection>

      <PortfolioSection id="certifications" title="Certifications">
        <p className="section-lead">Making room for what I learn next.</p>
        <p>
          This section can showcase completed courses, certifications and workshops, with a short
          note on the skills gained and a link to each credential.
        </p>
        <article className="certification-example">
          <div>
            <p className="entry-label">Example entry · replace with your completed course</p>
            <h3>Course or certification title</h3>
            <p className="entry-organization">Provider · Year completed</p>
          </div>
          <p>
            “Through this course, I developed my understanding of [topic] and practised [skill]. I
            applied what I learned by [brief example].”
          </p>
        </article>
      </PortfolioSection>

      <PortfolioSection id="contact" title="Contact">
        <p className="section-lead">Let’s turn an idea into a conversation.</p>
        <p>
          I’d love to hear about internships, collaborative projects and opportunities to learn. If
          you work with data or technology and think we could build something together, get in
          touch.
        </p>
        <a className="text-link contact-email" href="mailto:2424428@gmail.com">
          2424428@gmail.com
        </a>
        <div className="contact-links">
          <a
            className="text-link"
            href="https://www.linkedin.com/in/daria-osypova-31906a2aa/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className="text-link"
            href="https://github.com/Askada21"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </PortfolioSection>
    </>
  )
}
