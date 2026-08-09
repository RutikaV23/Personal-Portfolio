import { useEffect, useRef, useState } from 'react'
import certifications from './certificationsData.js'
import './Certifications.css'

function AwardIcon() {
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
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  )
}

const ACCENTS = ['purple', 'blue', 'cyan', 'purple']

function Certifications() {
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
      id="certifications"
      className={`certifications${inView ? ' certifications--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="certifications__inner">
        <header className="certifications__header">
          <span className="certifications__label">Certifications</span>
          <h2 className="certifications__heading">Learning &amp; Certifications</h2>
          <p className="certifications__subheading">
            Certifications and courses that have strengthened my technical foundation.
          </p>
          <span className="certifications__divider" aria-hidden="true" />
        </header>

        <div className="certifications__grid">
          {certifications.map((certification, index) => (
            <article className="cert-card" key={certification.id}>
              <span
                className={`cert-card__icon cert-card__icon--${ACCENTS[index % ACCENTS.length]}`}
                aria-hidden="true"
              >
                <AwardIcon />
              </span>
              <div className="cert-card__body">
                <span className="cert-card__label">Certificate</span>
                <h3 className="cert-card__title">{certification.title}</h3>
                <p className="cert-card__provider">{certification.provider}</p>
                {certification.link && (
                  <a
                    href={certification.link}
                    className="cert-card__button"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Certificate
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
