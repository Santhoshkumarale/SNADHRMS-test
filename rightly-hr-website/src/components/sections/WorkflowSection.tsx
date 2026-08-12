import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'

const workflows = ['Leave', 'WFH', 'Timesheet', 'Onboarding', 'Appraisal', 'Separation', 'No Due']
const steps = ['Employee Request', 'Validation', 'Approval', 'Notification', 'Completion']

export default function WorkflowSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Automated HR Workflows"
          subtitle="Reduce manual HR effort with intelligent workflow automation across all modules."
        />
        <AnimateOnScroll variant="scale">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 max-w-3xl mx-auto mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              {steps.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="px-4 py-2 bg-white rounded-lg border border-primary-200 text-primary-700 font-medium shadow-sm workflow-step">
                    {step}
                  </span>
                  {i < steps.length - 1 && <ArrowRight className="w-4 h-4 text-gray-400" />}
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
        <div className="flex flex-wrap justify-center gap-3">
          {workflows.map((w, i) => (
            <AnimateOnScroll key={w} variant="fade-up" delay={i * 60}>
              <span className="inline-block px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium hover:bg-primary-100 hover:scale-105 transition-all cursor-default">
                {w}
              </span>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
