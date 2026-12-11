const socialLinks = [
  { title: 'GitHub', href: 'https://github.com/Askada21', icon: 'github' },
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/daria-osypova-31906a2aa/',
    icon: 'linkedin',
  },
  { title: 'Email Daria', href: 'mailto:gcdariaosypova@gmail.com', icon: 'email' },
] as const

export default function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social and contact links">
      {socialLinks.map(({ title, href, icon }) => (
        <a
          key={icon}
          className="social-link"
          href={href}
          target={icon === 'email' ? undefined : '_blank'}
          rel={icon === 'email' ? undefined : 'noopener noreferrer'}
          aria-label={icon === 'email' ? title : `${title} (opens in a new tab)`}
          title={title}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            {icon === 'github' && (
              <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.99 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.63 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.56.23 2.71.11 2.99.72.79 1.16 1.8 1.16 3.03 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.04.76 2.1v3.09c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
            )}
            {icon === 'linkedin' && (
              <>
                <path d="M3 8h4v13H3zm6 0h3.8v1.8c.7-1.2 1.8-2 3.7-2 4 0 4.5 2.6 4.5 6V21h-4v-6.4c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V21H9z" />
                <circle cx="5" cy="4" r="2.2" />
              </>
            )}
            {icon === 'email' && (
              <g
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </g>
            )}
          </svg>
        </a>
      ))}
    </nav>
  )
}
