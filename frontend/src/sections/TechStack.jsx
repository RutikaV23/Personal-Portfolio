import { useEffect, useRef, useState } from 'react'
import './TechStack.css'

function CodeIcon() {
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

function LayersIcon() {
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
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  )
}

function DatabaseIcon() {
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
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  )
}

function ToolsIcon() {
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
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  )
}

function FlaskIcon() {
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
      <path d="M9 3h6" />
      <path d="M10 3v6l-5.2 9a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3" />
      <line x1="7" y1="14" x2="17" y2="14" />
    </svg>
  )
}

const CATEGORIES = [
  {
    id: 'languages',
    title: 'Languages',
    accent: 'purple',
    Icon: CodeIcon,
    items: ['Java', 'JavaScript', 'Python', 'C', 'SQL'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    accent: 'blue',
    Icon: LayersIcon,
    items: ['Spring Boot', 'Spring MVC', 'Node.js', 'Express.js', 'React.js', 'Bootstrap'],
  },
  {
    id: 'databases',
    title: 'Databases',
    accent: 'cyan',
    Icon: DatabaseIcon,
    items: ['MySQL', 'MongoDB', 'RDBMS', 'Database Design'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    accent: 'purple',
    Icon: ToolsIcon,
    items: ['Git & GitHub', 'VS Code', 'Eclipse', 'Postman', 'Swagger'],
  },
  {
    id: 'testing',
    title: 'Testing',
    accent: 'blue',
    Icon: FlaskIcon,
    items: ['JUnit', 'Puppeteer', 'Manual Testing', 'UI / Functional Testing'],
  },
]

function TechStack() {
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
      { threshold: 0.1 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      className={`techstack${inView ? ' techstack--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="techstack__inner">
        <span className="techstack__label">My Tech Stack</span>
        <h2 className="techstack__heading">
          Technologies <span className="techstack__heading-accent">I work with</span>
        </h2>

        <div className="techstack__grid">
          {CATEGORIES.map((category) => {
            const Icon = category.Icon
            return (
              <article className="techstack__card" key={category.id}>
                <header className="techstack__card-header">
                  <span
                    className={`techstack__card-icon techstack__card-icon--${category.accent}`}
                    aria-hidden="true"
                  >
                    <Icon />
                  </span>
                  <h3 className="techstack__card-title">{category.title}</h3>
                </header>
                <ul className="techstack__list">
                  {category.items.map((item) => (
                    <li className="techstack__list-item" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TechStack
