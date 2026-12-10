import { useEffect, useState } from 'react'
import { portfolioNavigation } from '../data/navigation'

export function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.site-header')
    if (!header) return
    let frame = 0

    function updateActiveSection() {
      frame = 0
      const threshold = header!.getBoundingClientRect().bottom + 80
      let active = ''
      for (const { id } of portfolioNavigation) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= threshold) active = id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        active = 'contact'
      }
      setActiveSection(active)
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateActiveSection)
    }

    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`)
      onScroll()
    })
    observer.observe(header)
    window.addEventListener('scroll', onScroll, { passive: true })

    // Keep bookmarks from the former reserved hash routes working.
    const hash = window.location.hash.replace(/^#\//, '#')
    const target = document.getElementById(hash.slice(1))
    const initialFrame = requestAnimationFrame(() => {
      if (target) {
        window.history.replaceState(null, '', hash)
        target.scrollIntoView()
      }
      updateActiveSection()
    })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(initialFrame)
      document.documentElement.style.removeProperty('--header-height')
    }
  }, [])

  return activeSection
}
