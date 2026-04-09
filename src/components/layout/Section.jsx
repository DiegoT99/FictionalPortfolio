import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
}) {
  return (
    <section id={id} className={`section-shell ${className}`.trim()}>
      {(eyebrow || title || description) && (
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>
      )}
      {children}
    </section>
  )
}