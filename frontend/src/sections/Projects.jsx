import { useEffect, useRef, useState } from 'react'
import projects from './projectsData.js'
import './Projects.css'

function FolderIcon() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function ArrowUpRightIcon() {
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
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.48C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  )
}

function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="project-card__preview">
        <img src={project.image} alt={project.alt ?? `Screenshot of ${project.title}`} />
        {project.highlight && (
          <span className="project-card__highlight">{project.highlight}</span>
        )}
      </div>
    )
  }

  return (
    <div className="project-card__preview project-card__preview--placeholder" aria-hidden="true">
      <span className="project-card__placeholder-icon">
        <FolderIcon />
      </span>
      {project.highlight && (
        <span className="project-card__highlight">{project.highlight}</span>
      )}
    </div>
  )
}

function Projects() {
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
      id="projects"
      className={`projects${inView ? ' projects--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="projects__inner">
        <header className="projects__header">
          <span className="projects__label">My Work</span>
          <h2 className="projects__heading">Featured Projects</h2>
          <p className="projects__subheading">
            Some of the projects I&apos;ve built while learning and working with modern
            technologies.
          </p>
          <span className="projects__divider" aria-hidden="true" />
        </header>

        <div className="projects__grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card__media">
                <ProjectPreview project={project} />
                <span className="project-card__category">{project.category}</span>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                {project.techComingSoon ? (
                  <p className="project-card__coming-soon">
                    Technology details coming soon
                  </p>
                ) : (
                  <ul className="project-card__tags">
                    {project.technologies.map((tech) => (
                      <li className="project-card__tag" key={tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-card__actions">
                  <a
                    href={project.link}
                    className="project-card__btn project-card__btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
                    <ArrowUpRightIcon />
                  </a>
                  <a
                    href={project.github}
                    className="project-card__btn project-card__btn--ghost"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                  >
                    <GithubIcon />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
