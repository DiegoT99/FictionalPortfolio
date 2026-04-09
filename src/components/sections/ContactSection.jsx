import { createElement } from 'react'
import { useState } from 'react'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'
import Section from '../layout/Section'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const initialFormState = {
  name: '',
  email: '',
  message: '',
}

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormState)
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentState) => ({ ...currentState, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Please complete all fields before submitting.',
      })
      return
    }

    setStatus({
      type: 'success',
      message:
        'Form UI is ready. Connect this action to Formspree, EmailJS, or Web3Forms for production submissions.',
    })
    setFormData(initialFormState)
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="A clean contact section ready for a form provider"
      description="The form below is intentionally provider-agnostic, so you can connect it to Formspree, EmailJS, Web3Forms, or your preferred service later."
    >
      <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <Reveal className="panel p-8 sm:p-10">
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <span className="rounded-2xl bg-brand-soft p-3 text-brand-strong">
                <FiMail />
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-muted">Email</p>
                <a href={`mailto:${profile.email}`} className="mt-2 block font-semibold text-text">
                  {profile.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="rounded-2xl bg-brand-soft p-3 text-brand-strong">
                <FiPhone />
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-muted">Phone</p>
                <a href={`tel:${profile.phone}`} className="mt-2 block font-semibold text-text">
                  {profile.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="rounded-2xl bg-brand-soft p-3 text-brand-strong">
                <FiMapPin />
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-muted">Location</p>
                <p className="mt-2 font-semibold text-text">{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map(({ label, href, icon: SocialIcon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="chip transition hover:border-brand/30 hover:text-text"
              >
                {createElement(SocialIcon, { className: 'mr-2' })}
                {label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="panel p-8 sm:p-10">
          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-text">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-2xl border border-line bg-surface/70 px-4 py-3 text-sm text-text outline-none transition focus:border-brand/40"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-text">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-line bg-surface/70 px-4 py-3 text-sm text-text outline-none transition focus:border-brand/40"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold text-text">
                Project brief
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-2xl border border-line bg-surface/70 px-4 py-3 text-sm text-text outline-none transition focus:border-brand/40"
                placeholder="Tell me about the scope, timeline, and goals."
              />
            </div>
            {status.type !== 'idle' ? (
              <p
                className={`text-sm ${
                  status.type === 'success'
                    ? 'text-emerald-600 dark:text-emerald-300'
                    : 'text-rose-600 dark:text-rose-300'
                }`.trim()}
              >
                {status.message}
              </p>
            ) : null}
            <Button type="submit">Send inquiry</Button>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}