import { useEffect, useRef, useState } from 'react'
import resume from '../assets/resume/Rutika-Vaidya-Resume.pdf'
import './About.css'

const RESUME_PATH = resume

const EDUCATION = [
  {
    year: '2025',
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'MGM College of Engineering and Technology, Nanded',
  },
  {
    year: '2021',
    title: 'HSC (Class XII)',
    institution: 'GSG College, Umarakhed',
    note: 'Percentage: 94%',
  },
  {
    year: '2019',
    title: 'SSC (Class X)',
    institution: 'Sakale Vidyalaya, Umarakhed',
    note: 'Percentage: 80%',
  },
]

function ServerIcon() {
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

function LayoutIcon() {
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
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
    </svg>
  )
}

function TestingIcon() {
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
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}

function AiIcon() {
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
      <path d="M12 3l1.9 5.8L19.7 10l-5.8 1.9L12 17.7l-1.9-5.8L4.3 10l5.8-1.9z" />
      <path d="M19 15l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" />
    </svg>
  )
}

function DocumentIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

const SERVICES = [
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Build RESTful APIs and backend systems using Node.js, Express.js, Spring Boot and MySQL.',
    accent: 'purple',
    Icon: ServerIcon,
  },
  {
    id: 'database',
    title: 'Database Development',
    description:
      'Design, optimize and manage relational databases using MySQL and follow best practices.',
    accent: 'blue',
    Icon: DatabaseIcon,
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    description:
      'Develop responsive web applications using React.js, modern UI libraries and REST APIs.',
    accent: 'cyan',
    Icon: LayoutIcon,
  },
  {
    id: 'testing',
    title: 'Testing & Debugging',
    description:
      'Test and debug applications using manual testing, JUnit, Postman and Puppeteer to ensure quality.',
    accent: 'blue',
    Icon: TestingIcon,
  },
  {
    id: 'ai',
    title: 'AI-Assisted Development',
    description:
      'Leverage AI tools to improve development efficiency, write clean code and solve problems.',
    accent: 'purple',
    Icon: AiIcon,
  },
]

function About() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [educationOpen, setEducationOpen] = useState(true)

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
      id="about"
      className={`about${inView ? ' about--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="about__grid">
        <div className="about__left">
          <span className="about__label">About Me</span>
          <h2 className="about__heading">Get to know me!</h2>
          <p className="about__intro">
            I&apos;m a Computer Science graduate and Software Developer with hands-on
            experience building backend systems and full-stack applications. I enjoy
            solving real-world problems, writing clean code, and continuously learning
            new technologies.
          </p>

          <div className="about-card education-card">
            <button
              type="button"
              className="education-card__header"
              aria-expanded={educationOpen}
              aria-controls="education-panel"
              onClick={() => setEducationOpen((prev) => !prev)}
            >
              <span className="education-card__title">
                <span className="education-card__icon" aria-hidden="true">
                  🎓
                </span>
                Education
              </span>
              <span
                className={`education-card__chevron${educationOpen ? ' education-card__chevron--open' : ''}`}
              >
                <ChevronDownIcon />
              </span>
            </button>

            <div
              id="education-panel"
              className={`education-card__body${educationOpen ? ' education-card__body--open' : ''}`}
            >
              <ol className="education-timeline">
                {EDUCATION.map((item) => (
                  <li className="education-timeline__item" key={item.year}>
                    <span className="education-timeline__dot" aria-hidden="true" />
                    <span className="education-timeline__year">{item.year}</span>
                    <div className="education-timeline__body">
                      <h4 className="education-timeline__title">{item.title}</h4>
                      <p className="education-timeline__institution">{item.institution}</p>
                      {item.note && (
                        <p className="education-timeline__note">{item.note}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="resume-card">
            <span className="resume-card__icon" aria-hidden="true">
              <DocumentIcon />
            </span>
            <div className="resume-card__content">
              <h3 className="resume-card__title">Download My Resume</h3>
              <p className="resume-card__description">
                Get a detailed overview of my skills, experience and projects.
              </p>
            </div>
            <a
              href={RESUME_PATH}
              className="resume-card__button"
              download="Rutika-Vaidya-Resume.pdf"
            >
              <DownloadIcon />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div className="about__right">
          <h3 className="about__panel-heading">What I Do</h3>
          <div className="services-grid">
            {SERVICES.map((service) => {
              const Icon = service.Icon
              return (
                <article className="service-card" key={service.id}>
                  <span
                    className={`service-card__icon service-card__icon--${service.accent}`}
                    aria-hidden="true"
                  >
                    <Icon />
                  </span>
                  <h4 className="service-card__title">{service.title}</h4>
                  <p className="service-card__description">{service.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
