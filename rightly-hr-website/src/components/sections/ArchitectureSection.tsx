import { Database, Server, Globe, Brain, Smartphone } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'

const layers = [
  { icon: Globe, label: 'Web Application', desc: 'Modern responsive interface', gradient: 'from-blue-500 to-cyan-400' },
  { icon: Smartphone, label: 'Mobile App (iOS & Android)', desc: 'Employee & manager HR on the go', gradient: 'from-indigo-500 to-violet-400' },
  { icon: Server, label: 'HRMS Backend', desc: 'Microservices & APIs', gradient: 'from-violet-500 to-purple-400' },
  { icon: Database, label: 'PostgreSQL Database', desc: 'Secure data storage', gradient: 'from-emerald-500 to-teal-400' },
  { icon: Brain, label: 'AI Services / Integrations', desc: 'External connections', gradient: 'from-amber-500 to-orange-400' },
]

export default function ArchitectureSection() {
  return (
    <section className="py-24 bg-surface-cool">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Built for Scale and Reliability"
          subtitle="A modern architecture designed to support organizations of all sizes with secure, scalable HR operations."
        />
        <div className="max-w-md mx-auto space-y-2">
          {layers.map((layer, i) => (
            <AnimateOnScroll key={layer.label} variant="fade-up" delay={i * 120}>
              <div>
                <div className="card-glow bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${layer.gradient} rounded-xl flex items-center justify-center shadow-md`}>
                    <layer.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{layer.label}</h3>
                    <p className="text-sm text-slate-500">{layer.desc}</p>
                  </div>
                </div>
                {i < layers.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className={`w-0.5 h-5 bg-gradient-to-b ${layer.gradient} rounded-full opacity-50`} />
                  </div>
                )}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
