import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import AnimateOnScroll from '../components/animations/AnimateOnScroll'
import ModuleHero from '../components/ui/ModuleHero'
import CTASection from '../components/ui/CTASection'
import ModuleCardAccent from '../components/animations/ModuleCardAccent'
import SectionBackdrop from '../components/animations/SectionBackdrop'
import { parseWorkflow, getRelatedModules } from '../data/moduleDetails'
import { getCategoryTheme, categoryCardIcon, categoryCardAccent } from '../data/categoryColors'
import type { Module } from '../data/modules'

interface ModuleDetailViewProps {
  module: Module & {
    overview: string
    benefits: string[]
    stats: { label: string; value: string }[]
    useCases: string[]
  }
}

export default function ModuleDetailView({ module }: ModuleDetailViewProps) {
  const theme = getCategoryTheme(module.category)
  const workflowSteps = parseWorkflow(module.workflow)
  const related = getRelatedModules(module.id)

  return (
    <>
      <ModuleHero
        moduleId={module.id}
        category={module.category}
        moduleName={module.name}
        overview={module.overview}
        stats={module.stats}
        icon={module.icon}
      />

      <section className={`py-24 ${theme.featuresBg} relative overflow-hidden`}>
        <SectionBackdrop variant="cool" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll variant="fade-up" className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Key Features</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Everything you need to manage {module.name.toLowerCase()} efficiently.</p>
            <div className={`mt-4 h-1 w-12 rounded-full ${theme.barBg} mx-auto`} />
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {module.features.map((feature, i) => (
              <AnimateOnScroll key={feature} variant="zoom-in" delay={i * 60}>
                <div className="card-glow flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm h-full">
                  <div className={`w-10 h-10 ${theme.iconBg} rounded-xl flex items-center justify-center shrink-0 shadow-sm`}>
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-800 font-semibold">{feature}</span>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {workflowSteps.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateOnScroll variant="fade-up" className="text-center mb-14">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Workflow</h2>
              <p className="text-slate-600">Automated step-by-step process from start to completion.</p>
            </AnimateOnScroll>
            <WorkflowTimeline steps={workflowSteps} iconBg={theme.iconBg} barBg={theme.barBg} />
          </div>
        </section>
      )}

      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <SectionBackdrop variant="warm" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimateOnScroll variant="fade-right">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Why It Matters</h2>
              <ul className="space-y-4">
                {module.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <span className={`w-8 h-8 ${theme.iconBg} rounded-lg flex items-center justify-center shrink-0`}>
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-slate-700 font-medium pt-1">{b}</span>
                  </li>
                ))}
              </ul>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-left">
              <div className={`rounded-2xl p-8 border border-slate-100 shadow-lg h-full ${theme.featuresBg}`}>
                <h3 className="text-xl font-bold text-slate-900 mb-6">Common Use Cases</h3>
                <ul className="space-y-4">
                  {module.useCases.map((uc) => (
                    <li key={uc} className="flex items-start gap-3">
                      <ArrowRight className={`w-5 h-5 shrink-0 mt-0.5 ${theme.accent}`} />
                      <span className="text-slate-700">{uc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateOnScroll variant="fade-up" className="text-center mb-10">
              <h2 className="text-2xl font-extrabold text-slate-900">Related Modules</h2>
            </AnimateOnScroll>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((rel, i) => {
                const iconBg = categoryCardIcon[rel.category] ?? categoryCardIcon['Core HR']
                const accent = categoryCardAccent[rel.category] ?? categoryCardAccent['Core HR']
                const RelIcon = rel.icon
                return (
                  <AnimateOnScroll key={rel.id} variant="fade-up" delay={i * 100}>
                    <Link to={`/modules/${rel.id}`} className="card-glow block bg-white rounded-2xl p-6 border border-slate-100 group relative overflow-hidden">
                      <ModuleCardAccent category={rel.category} />
                      <div className={`w-11 h-11 ${iconBg} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                        <RelIcon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 mb-2 group-hover:text-primary-700 transition-colors">{rel.name}</h3>
                      <p className="text-sm text-slate-500 line-clamp-2">{rel.description}</p>
                      <span className={`inline-flex items-center gap-1 text-sm font-semibold mt-4 ${accent} group-hover:gap-2 transition-all`}>
                        Learn More <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  </AnimateOnScroll>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <CTASection title={`Ready to explore ${module.name}?`} subtitle="Schedule a personalized demo and see how this module fits your organization." />
    </>
  )
}

function WorkflowTimeline({ steps, iconBg, barBg }: { steps: string[]; iconBg: string; barBg: string }) {
  return (
    <div className="relative">
      <div className={`hidden md:block absolute top-8 left-0 right-0 h-1 rounded-full ${barBg} opacity-40`} />
      <div className="grid grid-cols-1 md:grid-cols-none md:flex md:justify-between gap-4 md:gap-2">
        {steps.map((step, i) => (
          <AnimateOnScroll key={step} variant="scale" delay={i * 120} className="flex md:flex-col items-center gap-3 md:gap-0 md:flex-1">
            <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0 shadow-lg ${
              i === 0 ? `${iconBg} text-white timeline-dot-active` : 'bg-white text-slate-700 border-2 border-slate-200'
            }`}>
              {i + 1}
            </div>
            <p className="md:text-center md:mt-4 text-sm font-semibold text-slate-700 md:px-1 px-4 py-2 md:py-0 bg-white md:bg-transparent rounded-xl md:rounded-none border md:border-0 border-slate-100 shadow-sm md:shadow-none">
              {step}
            </p>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  )
}
