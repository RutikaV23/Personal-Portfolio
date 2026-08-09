import { useEffect, useRef, useState } from 'react'
import './Stats.css'

function ApiIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  )
}

function ProjectIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function ExperienceIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function TechIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

const STATS = [
  { id: 'apis', value: '20+', label: 'REST APIs Developed', accent: 'purple', Icon: ApiIcon },
  { id: 'projects', value: '4+', label: 'Major Projects', accent: 'blue', Icon: ProjectIcon },
  { id: 'experience', value: '1+', label: 'Years of Experience', accent: 'cyan', Icon: ExperienceIcon },
  { id: 'technologies', value: '10+', label: 'Technologies', accent: 'purple', Icon: TechIcon },
]

function Stats() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return undefined

    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`stats-section${inView ? ' stats-section--visible' : ''}`} ref={sectionRef}>
      <ul className="stats-card">
        {STATS.map((stat) => {
          const Icon = stat.Icon
          return (
            <li className="stats-item" key={stat.id}>
              <span className={`stats-item-icon stats-item-icon--${stat.accent}`} aria-hidden="true">
                <Icon />
              </span>
              <span className="stats-item-content">
                <strong className="stats-item-value">{stat.value}</strong>
                <span className="stats-item-label">{stat.label}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Stats
