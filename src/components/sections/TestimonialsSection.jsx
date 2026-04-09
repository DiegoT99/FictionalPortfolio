import { testimonials } from '../../data/testimonials'
import Section from '../layout/Section'
import Reveal from '../ui/Reveal'

export default function TestimonialsSection() {
  if (!testimonials.length) {
    return null
  }

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="Social proof that still looks restrained and credible"
      description="If testimonials are not relevant to your niche, empty the array and this section can disappear without breaking the layout."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.06} className="panel p-8">
            <p className="text-base leading-8 text-muted">“{testimonial.quote}”</p>
            <div className="mt-8 border-t border-line/70 pt-5">
              <p className="font-semibold text-text">{testimonial.name}</p>
              <p className="mt-1 text-sm text-muted">{testimonial.title}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}