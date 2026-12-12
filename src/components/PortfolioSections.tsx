import { useState, type ReactNode } from 'react'
import {
  aboutParagraphs,
  certifications,
  experience,
  projects,
  skillGroups,
  softSkills,
} from '../data/portfolio'
import ProjectScreenshot from './ProjectScreenshot'
import ActionLink from './ActionLink'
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

const projectTopics = ['All', 'Data Analytics', 'Machine Learning', 'Web', 'Hackathon'] as const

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

      <PortfolioSection id="tech-stack" title="Skills">
        <div className="skills-layout">
          <section aria-labelledby="technical-skills-title">
            <h3 id="technical-skills-title">Technical Skills</h3>
            <dl className="skills-table">
              {skillGroups.map(({ title, items }) => (
                <div className="skill-row" key={title}>
                  <dt>{title}</dt>
                  <dd>
                    <ul className="skill-tags">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="soft-skills-title">
            <h3 id="soft-skills-title">Soft Skills</h3>
            <ul className="soft-skills-list">
              {softSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        </div>
      </PortfolioSection>

      <PortfolioSection id="projects" title="Projects">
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
              <div className="project-timeline">
                <p className="entry-label">
                  {project.category.split(', ').map((part, index, parts) => (
                    <span className="project-category-part" key={`${index}-${part}`}>
                      {part}
                      {index < parts.length - 1 ? ',' : ''}
                    </span>
                  ))}
                </p>
                <span className="project-timeline-line" aria-hidden="true" />
              </div>
              <div className="project-details">
                <h3>{project.title}</h3>
                {project.highlights && (
                  <ul className="project-highlights" aria-label="Project highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>
                        <strong>{highlight}</strong>
                      </li>
                    ))}
                  </ul>
                )}
                {project.screenshot && (
                  <ProjectScreenshot
                    title={project.title}
                    image={project.screenshot}
                    images={project.screenshots}
                  />
                )}
                <p>{project.description}</p>
                <ul className="technology-list" aria-label="Technologies used">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <a
                  className="text-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel ?? 'GitHub'}
                  <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </PortfolioSection>

      <PortfolioSection id="experience" title="Experience">
        <div className="experience-list">
          {experience.map((entry) => (
            <article className="experience-entry" key={entry.title}>
              <p className="entry-label">{entry.period}</p>
              <div className="experience-card">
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
        <div className="certification-list">
          {certifications.map((certificate) => (
            <article className="certification-card" key={certificate.title}>
              <ProjectScreenshot title={certificate.title} image={certificate.image} />
              <h3>{certificate.title}</h3>
              <p className="entry-organization">
                {certificate.issuer}, {certificate.date}
              </p>
              <p>{certificate.description}</p>
            </article>
          ))}
        </div>
      </PortfolioSection>

      <PortfolioSection id="contact" title="Contact">
        <p className="section-lead">
          Let’s build something together and solve{' '}
          <span className="contact-accent">real-world challenges</span>.
        </p>
        <a className="text-link contact-email" href="mailto:gcdariaosypova@gmail.com">
          gcdariaosypova@gmail.com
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
          <ActionLink
            href={`${import.meta.env.BASE_URL}assets/documents/Daria-Osypova-CV.pdf`}
            download="Daria-Osypova-CV.pdf"
          >
            Download CV<span className="sr-only"> (PDF)</span>
          </ActionLink>
        </div>
      </PortfolioSection>
    </>
  )
}
