import ActionLink from '../components/ActionLink'
import DataSculpture from '../components/DataSculpture'
import Navigation from '../components/Navigation'
import SocialLinks from '../components/SocialLinks'
import PortfolioSections from '../components/PortfolioSections'
import ProfileFacts from '../components/ProfileFacts'
import '../styles/home.css'

export default function HomePage() {
  return (
    <div className="home-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="site-name" href="#home" aria-label="Daria Osypova — Home">
            Daria Osypova
          </a>
          <Navigation />
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="home-cover" id="home" tabIndex={-1} aria-labelledby="home-name">
          <div className="home-page">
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
                <ActionLink href="#projects">See Projects</ActionLink>
              </div>
              <SocialLinks />
            </section>

            <div className="home-art">
              <DataSculpture />
            </div>
          </div>
          <ProfileFacts />
        </section>
        <PortfolioSections />
      </main>
      <footer className="site-footer">
        <p>Daria Osypova | Dublin, Ireland</p>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  )
}
