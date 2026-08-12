import { useEffect } from 'react'
import Hero from '../components/sections/Hero'
import StatsBar from '../components/sections/StatsBar'
import TrustedBySection from '../components/sections/TrustedBySection'
import SectionHeading from '../components/ui/SectionHeading'
import FeatureCard, { ModuleCard, BenefitCard } from '../components/ui/Cards'
import ApprovalSection from '../components/sections/ApprovalSection'
import SelfServiceSection from '../components/sections/SelfServiceSection'
import ReportsSection from '../components/sections/ReportsSection'
import AISection from '../components/sections/AISection'
import SecuritySection from '../components/sections/SecuritySection'
import IntegrationsSection from '../components/sections/IntegrationsSection'
import LifecycleSection from '../components/sections/LifecycleSection'
import WorkflowSection from '../components/sections/WorkflowSection'
import ArchitectureSection from '../components/sections/ArchitectureSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/ui/CTASection'
import Button from '../components/ui/Button'
import { introFeatures, benefits } from '../data/benefits'
import { modules } from '../data/modules'
import { Database, Zap, Users, BarChart3 } from 'lucide-react'

const introIcons = [Database, Zap, Users, BarChart3]

export default function Home() {
  useEffect(() => {
    document.title = 'Rightly HR – One Platform for Smarter Human Resource Management'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', 'Rightly HR is a complete HRMS platform for managing recruitment, onboarding, attendance, leave, performance, payroll, and the full employee lifecycle.')
  }, [])

  return (
    <>
      <Hero />
      <StatsBar />
      <TrustedBySection />

      <section className="py-24 bg-white relative">
        <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Everything You Need to Manage Your Workforce"
            subtitle="Rightly HR provides a centralized platform to manage the employee lifecycle from recruitment and onboarding through attendance, performance, payroll, and offboarding."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {introFeatures.map((f, i) => {
              const Icon = introIcons[i]
              return (
                <FeatureCard
                  key={f.title}
                  title={f.title}
                  description={f.description}
                  icon={<Icon className="w-6 h-6" />}
                  delay={i * 100}
                  colorIndex={i}
                />
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 gradient-section-alt relative overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 bg-violet-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Powerful HR Modules for Every Stage of the Employee Lifecycle"
            subtitle="Comprehensive modules designed to handle every aspect of human resource management."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {modules.slice(0, 8).map((mod, i) => (
              <ModuleCard
                key={mod.id}
                moduleId={mod.id}
                category={mod.category}
                name={mod.name}
                description={mod.description}
                icon={<mod.icon className="w-6 h-6" />}
                delay={i * 80}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button to="/modules" variant="outline" size="lg">View All {modules.length} Modules</Button>
          </div>
        </div>
      </section>

      <ApprovalSection />
      <SelfServiceSection />
      <ReportsSection />
      <AISection />
      <IntegrationsSection />
      <WorkflowSection />
      <SecuritySection />
      <LifecycleSection />
      <ArchitectureSection />
      <TestimonialsSection />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Organizations Choose Rightly HR"
            subtitle="Discover the benefits of centralizing your HR operations on one unified platform."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.slice(0, 4).map((b, i) => (
              <BenefitCard key={b.title} title={b.title} description={b.description} delay={i * 100} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button to="/benefits" variant="outline" size="lg">View All Benefits</Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
