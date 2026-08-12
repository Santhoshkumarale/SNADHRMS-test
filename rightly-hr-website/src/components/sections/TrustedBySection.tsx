import AnimateOnScroll from '../animations/AnimateOnScroll'

const logos = ['Acme Corp', 'TechFlow', 'GlobalHR', 'InnovateCo', 'PeopleFirst', 'WorkSmart']

export default function TrustedBySection() {
  return (
    <section className="py-14 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll variant="fade-up">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
            Powering HR for forward-thinking organizations
          </p>
        </AnimateOnScroll>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {logos.map((logo, i) => (
            <AnimateOnScroll key={logo} variant="fade-up" delay={i * 60}>
              <div className="px-6 py-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-400 font-bold text-sm tracking-wide hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50/50 transition-all duration-300 cursor-default">
                {logo}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
