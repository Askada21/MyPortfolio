import type { ReactNode } from 'react'
import { aboutParagraphs, experience, projects, skillGroups } from '../data/portfolio'
import SocialLinks from './SocialLinks'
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
    <section className="portfolio-section" id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className="section-inner">
        <h2 id={`${id}-title`}>{title}</h2>
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}

export default function PortfolioSections() {
  return (
    <>
      <div className="profile-facts" aria-label="Location and education">
        <dl>
          <div>
            <dt>Based in</dt>
            <dd>Dublin, Ireland</dd>
          </div>
          <div>
            <dt>Studying</dt>
            <dd>BSc (Hons) Data Science &amp; AI, TU Dublin</dd>
          </div>
        </dl>
      </div>

      <PortfolioSection id="about" title="About">
        {aboutParagraphs.map((paragraph, index) => (
          <p key={paragraph} className={index === 0 ? 'section-lead' : undefined}>
            {paragraph}
          </p>
        ))}
      </PortfolioSection>

      <PortfolioSection id="tech-stack" title="Tech Stack">
        <p className="section-lead">The tools I’m learning and using to bring ideas to life.</p>
        <p>
          My focus is on Python and SQL for working with data, alongside the programming and web
          development tools I use in university and personal projects.
        </p>
        <div className="skills-grid">
          {skillGroups.map(({ title, items }) => (
            <div className="skill-group" key={title}>
              <h3>{title}</h3>
              <ul className="technology-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PortfolioSection>

      <PortfolioSection id="projects" title="Projects">
        <p className="section-lead">Learning by building.</p>
        <p>
          A selection of academic and hackathon projects that helped me put ideas into practice.
        </p>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-entry" key={project.title}>
              <p className="entry-label">{project.category}</p>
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
                View {project.title} on GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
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
              <div>
                <h3>{entry.title}</h3>
                <p className="entry-organization">{entry.organization}</p>
                <p>{entry.description}</p>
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
        <div className="certification-example">
          <p className="entry-label">Example entry · replace with your completed course</p>
          <h3>Course or certification title</h3>
          <p>Provider · Year completed</p>
          <p>
            “Through this course, I developed my understanding of [topic] and practised [skill]. I
            applied what I learned by [brief example].”
          </p>
        </div>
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
        <SocialLinks />
      </PortfolioSection>
    </>
  )
}
