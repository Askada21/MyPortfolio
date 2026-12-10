import { portfolioNavigation } from '../data/navigation'
import { useSectionNavigation } from '../hooks/useSectionNavigation'

export default function Navigation() {
  const activeSection = useSectionNavigation()
  return (
    <nav className="home-navigation" aria-label="Main navigation">
      {portfolioNavigation.map(({ title, id }) => (
        <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>
          {title}
        </a>
      ))}
    </nav>
  )
}
