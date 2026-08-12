import { Plug, Clock } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import { availableIntegrations, futureIntegrations } from '../../data/features'

export default function IntegrationsSection() {
  return (
    <section className="py-24 bg-white dot-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Connect with Your Existing Tools"
          subtitle="Integrate Rightly HR with your organization's technology ecosystem."
        />
        <div className="grid md:grid-cols-2 gap-8">
          <AnimateOnScroll variant="fade-right">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-400 rounded-xl flex items-center justify-center">
                  <Plug className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Available Integrations</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {availableIntegrations.map((i) => (
                  <span key={i} className="px-4 py-2.5 bg-white text-emerald-700 border border-emerald-200 rounded-xl text-sm font-semibold shadow-sm">{i}</span>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fade-left">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-400 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Integration Ready / Future</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {futureIntegrations.map((i) => (
                  <span key={i} className="px-4 py-2.5 bg-white text-amber-800 border border-amber-200 rounded-xl text-sm font-semibold shadow-sm">{i}</span>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
