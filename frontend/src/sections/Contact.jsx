import { useEffect, useRef, useState } from 'react'
import { sendContactMessage } from '../services/api'
import './Contact.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FIELDS = [
  { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
  { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
  { id: 'subject', label: 'Subject', type: 'text', placeholder: 'How can I help?' },
]

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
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

function SendIcon() {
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
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function Contact() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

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

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev))
    if (submitted) setSubmitted(false)
    if (submitError) setSubmitError(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (submitting) return

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) nextErrors.email = 'Please enter a valid email address.'
    else if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!form.message.trim()) nextErrors.message = 'Please enter your message.'

    setErrors(nextErrors)
    setSubmitted(false)
    setSubmitError(null)

    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)

    try {
      await sendContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      })
      setSubmitted(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className={`contact${inView ? ' contact--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="contact__inner">
        <header className="contact__header">
          <span className="contact__label">Get in Touch</span>
          <h2 className="contact__heading">Let&apos;s Work Together</h2>
          <p className="contact__subheading">
            Have a project, opportunity, or just want to connect? I&apos;d love to hear
            from you.
          </p>
          <span className="contact__divider" aria-hidden="true" />
        </header>

        <div className="contact__grid">
          <div className="contact-info">
            <h3 className="contact-info__heading">Let&apos;s connect</h3>
            <p className="contact-info__description">
              I&apos;m always open to discussing software development opportunities,
              interesting projects, and new ideas.
            </p>

            <div className="contact-info__cards">
              <a href="mailto:vaidyadsrutika@gmail.com" className="contact-info__card">
                <span className="contact-info__card-icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <span className="contact-info__card-body">
                  <span className="contact-info__card-label">Email</span>
                  <span className="contact-info__card-value">vaidyadsrutika@gmail.com</span>
                </span>
              </a>

              <a
                  href="https://www.linkedin.com/in/rutikavaidya/"
                className="contact-info__card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-info__card-icon" aria-hidden="true">
                  <LinkedInIcon />
                </span>
                <span className="contact-info__card-body">
                  <span className="contact-info__card-label">LinkedIn</span>
                  <span className="contact-info__card-value">Connect with me on LinkedIn</span>
                </span>
              </a>

              <a
                href="https://github.com/"
                className="contact-info__card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-info__card-icon" aria-hidden="true">
                  <GithubIcon />
                </span>
                <span className="contact-info__card-body">
                  <span className="contact-info__card-label">GitHub</span>
                  <span className="contact-info__card-value">View my projects</span>
                </span>
              </a>
            </div>

            <div className="contact-info__social">
              <span className="contact-info__social-label">Follow me</span>
              <div className="contact-info__social-links">
                <a
                  className="contact-info__social-link"
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GithubIcon />
                </a>
                <a
                  className="contact-info__social-link"
                href="https://www.linkedin.com/in/rutikavaidya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <form onSubmit={handleSubmit} noValidate>
              {FIELDS.map((field) => (
                <div className="contact-form__field" key={field.id}>
                  <label className="contact-form__label" htmlFor={field.id}>
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    className={`contact-form__input${errors[field.id] ? ' contact-form__input--error' : ''}`}
                    placeholder={field.placeholder}
                    value={form[field.id]}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors[field.id])}
                    aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
                  />
                  {errors[field.id] && (
                    <p id={`${field.id}-error`} className="contact-form__error" role="alert">
                      {errors[field.id]}
                    </p>
                  )}
                </div>
              ))}

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={`contact-form__input contact-form__textarea${errors.message ? ' contact-form__input--error' : ''}`}
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  rows="5"
                />
                {errors.message && (
                  <p id="message-error" className="contact-form__error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitted && (
                <div className="contact-form__success" role="status">
                  Thanks! Your message has been sent successfully.
                </div>
              )}

              {submitError && (
                <p className="contact-form__error" role="alert">
                  {submitError}
                </p>
              )}

              <button type="submit" className="contact-form__submit" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Message'}
                <SendIcon />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
