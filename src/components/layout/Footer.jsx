import { createElement } from 'react'
import { sectionIds } from '../../data/profile'
import { socials } from '../../data/socials'

export default function Footer() {
  return (
    <footer className="border-t border-line/70 py-10">
      <div className="container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-text">Modular Portfolio Template</p>
          <p className="mt-2 text-sm text-muted">
            Designed to be customized for developers, designers, freelancers, and consultants.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted">
            {sectionIds.map((sectionId) => (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                className="transition hover:text-text"
              >
                {sectionId === 'hero' ? 'Home' : sectionId}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {socials.map(({ label, href, icon: SocialIcon }) => (
            <a
              key={label}
              href={href}
              className="chip transition hover:border-brand/30 hover:text-text"
              target="_blank"
              rel="noreferrer"
            >
              {createElement(SocialIcon, { className: 'mr-2' })}
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}