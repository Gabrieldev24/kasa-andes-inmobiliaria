import { Star } from 'lucide-react'
import { motion } from 'motion/react'
import SectionHeading from '@/components/common/SectionHeading'
import { TESTIMONIALS } from '@/data/inmobiliariaData'

export default function TestimonialsSection() {
  return (
    <section
      id="testimonios"
      className="scroll-mt-24 border-y border-carbon/10 bg-white/60"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Testimonials"
          title="Lo que dicen nuestras familias"
          description="Más de 3,800 familias ya viven en un proyecto KasaAndes. Estas son algunas de sus historias."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-3xl border border-carbon/5 bg-crema p-6 sm:p-7"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <Star
                    key={starIndex}
                    className={`size-4 ${
                      starIndex < testimonial.rating
                        ? 'fill-mostaza text-mostaza'
                        : 'fill-transparent text-carbon/20'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="mt-4 text-sm leading-relaxed text-carbon sm:text-base">
                “{testimonial.quote}”
              </blockquote>

              <footer className="mt-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-carbon text-sm font-bold text-crema">
                  {testimonial.author.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold">{testimonial.author}</p>
                  <p className="text-xs text-humo">
                    {testimonial.role} · {testimonial.district}
                  </p>
                </div>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
