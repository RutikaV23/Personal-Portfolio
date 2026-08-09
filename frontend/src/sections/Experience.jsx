import { useEffect, useRef, useState } from 'react'
import './Experience.css'

const HIGHLIGHT_TEXT = '20+ RESTful API endpoints'

const PROJECT_TECH = ['Node.js', 'Express.js', 'MySQL']

const RESPONSIBILITIES = [
  'Engineered 20+ RESTful API endpoints using Node.js and Express.js for a production biomedical waste management system, supporting organization onboarding, hospital-agency tie-ups and biomedical waste workflows.',
  'Implemented JWT-based authentication and role-based access control (RBAC) across user roles to secure API endpoints and permissions.',
  'Established audit logging functionality for compliance, traceability and debugging of workflow operations.',
  'Designed and maintained MySQL relational database schemas supporting hospital-agency organization onboarding.',
  'Collaborated with the engineering team using Git/GitHub, Postman and Swagger for version control, API testing and documentation.',
  'Wrote JUnit tests for backend logic and performed manual API/workflow testing.',
  'Used Puppeteer for automated browser-based testing of application flows.',
  'Used AI-assisted coding tools including ChatGPT, OpenCode and Kilo Code within VS Code for debugging and code review.',
]

const SUMMARY_ITEMS = ['Backend APIs', 'Database Design', 'Authentication & RBAC', 'Testing & Debugging']

function CalendarIcon() {
  return (
    <svg
      width="14"
      height="14"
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

function MapPinIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function renderResponsibility(text) {
  const parts = text.split(HIGHLIGHT_TEXT)
  if (parts.length === 1) return text

  return (
    <>
      {parts[0]}
      <strong className="experience-card__highlight">{HIGHLIGHT_TEXT}</strong>
      {parts.slice(1).join(HIGHLIGHT_TEXT)}
    </>
  )
}

function Experience() {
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
      id="experience"
      className={`experience${inView ? ' experience--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="experience__inner">
        <header className="experience__header">
          <span className="experience__label">My Experience</span>
          <h2 className="experience__heading">Where I&apos;ve Worked</h2>
          <p className="experience__subheading">
            Hands-on experience building real-world software systems.
          </p>
          <span className="experience__divider" aria-hidden="true" />
        </header>

        <div className="experience__grid">
          <div className="experience__timeline" aria-hidden="true">
            <span className="experience__timeline-line" />
            <span className="experience__timeline-dot" />
          </div>

          <article className="experience-card">
            <h3 className="experience-card__role">Software Developer Intern</h3>
            <p className="experience-card__company">
              <MapPinIcon />
              TeknoTantra Systems Pvt. Ltd., Pune, India
            </p>
            <span className="experience-card__duration">
              <CalendarIcon />
              Feb 2026 – Present
            </span>

            <div className="experience-card__project">
              <h4 className="experience-card__project-title">
                BIO Medical Waste Management System
              </h4>
              <ul className="experience-card__tags">
                {PROJECT_TECH.map((tech) => (
                  <li className="experience-card__tag" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="experience-card__responsibilities">
              {RESPONSIBILITIES.map((item, index) => (
                <li className="experience-card__responsibility" key={index}>
                  {renderResponsibility(item)}
                </li>
              ))}
            </ul>
          </article>

          <aside className="experience-summary">
            <h4 className="experience-summary__title">Software Development</h4>
            <ul className="experience-summary__list">
              {SUMMARY_ITEMS.map((item) => (
                <li className="experience-summary__item" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Experience
