import { motion as Motion } from 'framer-motion'
import { skills } from '../../data/skills'
import Section from '../layout/Section'

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow="Skills and services"
      title="A reusable capability section that can sell services or summarize strengths"
      description="Present this area as a skills grid, service menu, or hybrid offer stack depending on how you position your work."
    >
      <Motion.div
        className="grid gap-6 lg:grid-cols-3"
        variants={listVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        {skills.map((skill) => (
          <Motion.article
            key={skill.title}
            variants={itemVariants}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="panel group p-8"
            whileHover={{ y: -4 }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-lg font-semibold text-brand-strong">
              {skill.title
                .split(' ')
                .slice(0, 2)
                .map((part) => part[0])
                .join('')}
            </div>
            <h3 className="mt-6 text-2xl font-semibold">{skill.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{skill.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              {skill.points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Motion.article>
        ))}
      </Motion.div>
    </Section>
  )
}