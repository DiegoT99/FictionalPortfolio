import { FiDownload } from 'react-icons/fi'
import { experience } from '../../data/experience'
import { profile } from '../../data/profile'
import Section from '../layout/Section'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow="Experience and resume"
      title="A clean timeline for roles, education, and certifications"
      description="Keep this section broad enough to cover full-time work, independent practice, formal education, and proof-of-skill credentials."
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="panel p-8 sm:p-10">
          <p className="text-sm uppercase tracking-[0.28em] text-muted">Resume</p>
          <h3 className="mt-5 text-3xl font-semibold">Keep your downloadable CV one click away</h3>
          <p className="mt-5 text-sm leading-7 text-muted">
            The button below is a placeholder. Replace the link in the profile data file with a hosted PDF or cloud storage URL.
          </p>
          <Button href={profile.resumeUrl} variant="secondary" className="mt-8">
            Download resume
            <FiDownload className="ml-2" />
          </Button>
        </Reveal>

        <div className="space-y-4">
          {experience.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06} className="panel p-7 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-text">{item.title}</p>
                  <p className="mt-1 text-sm text-brand">{item.company}</p>
                </div>
                <span className="chip">{item.period}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}