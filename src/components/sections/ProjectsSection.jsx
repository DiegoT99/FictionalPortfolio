import { useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { projectCategories, projects } from '../../data/projects'
import Section from '../layout/Section'

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects
    }

    return projects.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <Section
      id="projects"
      eyebrow="Featured work"
      title="Project cards designed for premium case study previews"
      description="The optional category filter keeps the section flexible for multidisciplinary portfolios without adding unnecessary complexity."
    >
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`chip transition ${
              activeCategory === category
                ? 'border-brand/30 bg-brand-soft/70 text-text'
                : 'hover:border-brand/30 hover:text-text'
            }`.trim()}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <Motion.article
            key={project.title}
            className="panel overflow-hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            whileHover={{ y: -4 }}
          >
            <img
              src={project.image}
              alt={project.alt}
              className="h-56 w-full object-cover"
              loading="lazy"
            />
            <div className="p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <span className="chip">{project.category}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <a
                  href={project.liveUrl}
                  className="inline-flex items-center text-sm font-semibold text-text transition hover:text-brand"
                >
                  Live preview
                  <FiArrowUpRight className="ml-2" />
                </a>
                <a
                  href={project.repoUrl}
                  className="inline-flex items-center text-sm font-semibold text-muted transition hover:text-text"
                >
                  Code
                  <FiGithub className="ml-2" />
                </a>
              </div>
            </div>
          </Motion.article>
        ))}
      </div>
    </Section>
  )
}