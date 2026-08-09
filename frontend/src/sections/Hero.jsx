import './Hero.css'

const TECH_STACK = ['Java', 'Spring Boot', 'Node.js', 'React', 'MySQL']

function ArrowRightIcon() {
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
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function ExternalLinkIcon() {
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
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.48C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  )
}

function BriefcaseIcon() {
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
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

function CodeIcon() {
  return (
    <svg
      width="20"
      height="20"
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

function Hero() {
  const scrollToSection = (id) => {
    const target = document.getElementById(id)
    if (!target) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <span className="hero__glow hero__glow--purple" aria-hidden="true" />
      <span className="hero__glow hero__glow--blue" aria-hidden="true" />
      <span className="hero__outline-ring" aria-hidden="true" />

      <div className="hero__grid">
        <div className="hero__content">
          <span className="hero__badge">Hello, I'm 👋</span>

          <h1 className="hero__title">
            <span className="hero__name-gradient">Rutika</span>{' '}
            <span className="hero__name-white">Vaidya</span>
          </h1>

          <p className="hero__role">Software Developer</p>

          <p className="hero__tech">{TECH_STACK.join(' • ')}</p>

          <p className="hero__intro">
            Computer Science graduate and Software Developer with hands-on experience in
            building scalable backend systems and full-stack web applications. Passionate
            about solving real-world problems with clean code and modern technologies.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              className="hero__btn hero__btn--primary"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              className="hero__btn hero__btn--secondary"
              onClick={() => scrollToSection('contact')}
            >
              Contact Me
              <ExternalLinkIcon />
            </button>
          </div>

          <div className="hero__social">
            <span className="hero__social-label">Connect with me</span>
            <div className="hero__social-links">
              <a
                className="hero__social-link"
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                className="hero__social-link"
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                className="hero__social-link"
                href="mailto:your-email@example.com"
                aria-label="Email"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-bg" aria-hidden="true">
            <span className="hero__ring hero__ring--outer" />
            <span className="hero__ring hero__ring--inner" />
            <span className="hero__dot hero__dot--1" />
            <span className="hero__dot hero__dot--2" />
            <span className="hero__dot hero__dot--3" />
            <span className="hero__code-chip">{'</>'}</span>
          </div>

          {/* Replace the placeholder avatar with an <img> when a profile photo is added to src/assets */}
          <div className="hero__avatar" role="img" aria-label="Rutika Vaidya profile placeholder">
            <span className="hero__avatar-monogram">RV</span>
          </div>

          <div className="hero__card">
            <span className="hero__card-icon" aria-hidden="true">
              <BriefcaseIcon />
            </span>
            <div className="hero__card-text">
              <h3 className="hero__card-title">Software Developer Intern</h3>
              <p className="hero__card-company">TeknoTantra Systems Pvt. Ltd.</p>
              <p className="hero__card-date">Feb 2026 – Present</p>
            </div>
          </div>

          <div className="hero__badge-exp">
            <span className="hero__badge-exp-icon" aria-hidden="true">
              <CodeIcon />
            </span>
            <div className="hero__badge-exp-text">
              <strong className="hero__badge-exp-value">Hands-on</strong>
              <span className="hero__badge-exp-label">Software Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
