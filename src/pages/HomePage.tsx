import ActionLink from '../components/ActionLink'
import DataSculpture from '../components/DataSculpture'
import Navigation from '../components/Navigation'
import SocialLinks from '../components/SocialLinks'
import { pageHref } from '../data/navigation'
import '../styles/home.css'

export default function HomePage() {
  return (
    <div className="home-shell">
      <header className="site-header">
        <div className="header-inner">
          <a
            className="site-name"
            href={import.meta.env.BASE_URL}
            aria-label="Daria Osypova — Home"
          >
            Daria Osypova
          </a>
          <Navigation />
        </div>
      </header>

      <main className="home-page" id="main-content" tabIndex={-1}>
        <section className="home-intro" aria-labelledby="home-name">
          <div className="home-heading">
            <h1 id="home-name">
              <span>DARIA</span>
              <span>OSYPOVA</span>
            </h1>
          </div>

          <div className="home-copy">
            <p className="home-role">DATA SCIENCE &amp; AI STUDENT</p>
            <p>at Technological University Dublin</p>
            <p className="home-description">
              Work with data, and turn ideas into practical solutions.
            </p>
          </div>

          <div className="home-actions">
            <ActionLink href={pageHref('/projects')} aria-label="See Projects (coming soon)">
              See Projects
            </ActionLink>
          </div>
          <SocialLinks />
        </section>

        <div className="home-art">
          <DataSculpture />
        </div>
      </main>
    </div>
  )
}
