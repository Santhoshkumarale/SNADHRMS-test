import { ChevronRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import { lifecycleSteps } from '../../data/benefits'

const stepColors = [
  'from-blue-500 to-cyan-400', 'from-violet-500 to-purple-400', 'from-fuchsia-500 to-pink-400',
  'from-emerald-500 to-teal-400', 'from-blue-600 to-indigo-400', 'from-teal-500 to-emerald-400',
  'from-amber-500 to-orange-400', 'from-rose-500 to-red-400', 'from-violet-600 to-indigo-400',
  'from-orange-500 to-amber-400', 'from-pink-500 to-rose-400', 'from-slate-600 to-slate-400',
]

export default function LifecycleSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-primary-50 via-violet-50/30 to-white overflow-hidden relative">
      <div className="absolute inset-0 mesh-gradient opacity-60 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Manage the Complete Employee Lifecycle in One Platform"
          subtitle="From recruitment to offboarding, Rightly HR supports every stage of the employee journey."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 max-w-6xl mx-auto">
          {lifecycleSteps.map((step, i) => (
            <AnimateOnScroll key={step} variant="scale" delay={i * 60}>
              <div className="group relative flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${stepColors[i]} flex items-center justify-center text-white text-xs font-bold mb-2 shadow-md group-hover:scale-110 transition-transform ${i === 0 ? 'timeline-dot-active' : ''}`}>
                  {i + 1}
                </div>
                <div className="bg-white rounded-xl px-3 py-2.5 shadow-sm border border-slate-100 text-xs font-semibold text-slate-800 text-center group-hover:shadow-md group-hover:border-primary-200 group-hover:-translate-y-1 transition-all w-full">
                  {step}
                </div>
                {i < lifecycleSteps.length - 1 && i % 2 === 1 && (
                  <ChevronRight className="w-4 h-4 text-primary-300 absolute -right-1 top-4 hidden xl:block" />
                )}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
