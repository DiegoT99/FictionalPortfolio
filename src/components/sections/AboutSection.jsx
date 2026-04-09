import { profile } from '../../data/profile'
import Section from '../layout/Section'
import Reveal from '../ui/Reveal'

export default function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Built to flex around your personal brand"
      description="Use the layout and content model as a starting point, then adapt the messaging to fit your niche, voice, and services."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="panel p-8 sm:p-10">
          <p className="text-lg leading-8 text-muted">{profile.longBio}</p>
        </Reveal>
        <Reveal delay={0.08} className="panel p-8 sm:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-muted">What it supports</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
                <li>Developer portfolios and technical case studies</li>
                <li>Freelance service businesses and consultants</li>
                <li>Designers, creatives, and boutique studios</li>
              </ul>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-muted">What to customize</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
                <li>Name, headline, and intro content</li>
                <li>Projects, experience, testimonials, and links</li>
                <li>Theme colors, contact details, and SEO settings</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}