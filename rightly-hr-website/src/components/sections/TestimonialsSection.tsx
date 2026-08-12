import { Star, Quote } from 'lucide-react'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import SectionHeading from '../ui/SectionHeading'

const testimonials = [
  {
    quote: 'Rightly HR transformed how we manage our 800+ employee workforce. Approvals that took days now happen in hours.',
    name: 'Priya Sharma',
    role: 'HR Director',
    company: 'TechVentures Inc.',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    quote: 'The recruitment and onboarding modules alone saved our team 20+ hours per week. Our new hires love the self-service portal.',
    name: 'James Mitchell',
    role: 'Head of People Operations',
    company: 'GlobalServe Ltd.',
    color: 'from-violet-500 to-purple-400',
  },
  {
    quote: 'Finally, one platform for attendance, leave, performance, and reports. The analytics dashboard gives our leadership real visibility.',
    name: 'Ananya Reddy',
    role: 'CHRO',
    company: 'InnovateCorp',
    color: 'from-emerald-500 to-teal-400',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-surface-cool dot-grid relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Trusted by HR Teams Worldwide"
          subtitle="See why organizations choose Rightly HR to power their human resource operations."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimateOnScroll key={t.name} variant="fade-up" delay={i * 120}>
              <div className="testimonial-card rounded-2xl p-7 h-full card-glow relative">
                <Quote className="w-10 h-10 text-primary-200 absolute top-5 right-5" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed mb-6 text-sm">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
