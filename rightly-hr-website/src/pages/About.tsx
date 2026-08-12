import { useEffect } from 'react'
import { Target, Eye, Users, CheckCircle } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import PageHero from '../components/ui/PageHero'
import AnimateOnScroll from '../components/animations/AnimateOnScroll'
import SectionBackdrop from '../components/animations/SectionBackdrop'
import { pageHeroes } from '../data/heroConfig'

const problems = [
  { title: 'Fragmented HR Data', desc: 'Centralize employee information across departments and eliminate data silos.' },
  { title: 'Manual HR Processes', desc: 'Automate repetitive tasks like leave approvals, onboarding, and document management.' },
  { title: 'Slow Approval Cycles', desc: 'Streamline approval workflows with centralized management and notifications.' },
  { title: 'Limited Workforce Visibility', desc: 'Gain real-time insights into attendance, leave, performance, and hiring trends.' },
  { title: 'Poor Employee Experience', desc: 'Empower employees with self-service portals for HR requests and information.' },
  { title: 'Compliance Challenges', desc: 'Maintain secure access controls, audit trails, and document management.' },
]

const audiences = [
  'HR Managers', 'HR Administrators', 'Business Owners', 'Managers', 'Employees',
  'Recruitment Teams', 'Payroll Teams', 'IT Administrators', 'Enterprise Organizations',
]

export default function About() {
  useEffect(() => {
    document.title = 'About Rightly HR – Our Mission & Vision'
  }, [])

  return (
    <>
      <PageHero
        title="About Rightly HR"
        subtitle="One Platform for Smarter Human Resource Management"
        badge="Our Story"
        variant={pageHeroes.about.variant}
        heroImage={pageHeroes.about.image}
        heroImageAlt={pageHeroes.about.imageAlt}
        showMascot
        mascotVariant="about"
      />

      <section className="py-20 bg-white relative overflow-hidden">
        <SectionBackdrop variant="cool" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What is Rightly HR?"
            subtitle="Rightly HR is a complete enterprise HRMS platform designed to simplify human resource management for organizations of all sizes."
            centered
          />
          <AnimateOnScroll variant="fade-up" delay={100}>
            <p className="text-gray-600 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Rightly HR brings together people, processes, automation, and insights in one unified platform.
              From recruitment and onboarding to attendance, performance, compensation, and offboarding,
              Rightly HR provides the tools HR teams need to manage the complete employee lifecycle efficiently.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <AnimateOnScroll variant="fade-right" delay={150}>
              <div className="card-glow bg-primary-50 rounded-2xl p-8 border border-primary-100 h-full group hover:shadow-lg transition-shadow">
                <Eye className="w-10 h-10 text-primary-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To empower organizations to build efficient, connected, and employee-focused workplaces.
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-left" delay={250}>
              <div className="card-glow bg-secondary-50 rounded-2xl p-8 border border-secondary-100 h-full group hover:shadow-lg transition-shadow">
                <Target className="w-10 h-10 text-secondary-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To simplify human resource management by bringing people, processes, automation, and insights together in one platform.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <SectionBackdrop variant="violet" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Problems We Solve" subtitle="Rightly HR addresses the most common challenges faced by HR teams and organizations." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.map((p, i) => (
              <AnimateOnScroll key={p.title} variant="zoom-in" delay={i * 70}>
                <div className="card-glow bg-white rounded-xl p-6 border border-gray-100 shadow-sm h-full group hover:-translate-y-1 transition-transform duration-300">
                  <CheckCircle className="w-6 h-6 text-primary-600 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-gray-900 mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-600">{p.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative overflow-hidden">
        <SectionBackdrop variant="warm" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Who Is It For?" subtitle="Rightly HR is designed for every stakeholder in the HR ecosystem." />
          <div className="flex flex-wrap justify-center gap-4">
            {audiences.map((a, i) => (
              <AnimateOnScroll key={a} variant="fade-up" delay={i * 50}>
                <span className="inline-flex items-center gap-2 px-5 py-3 bg-gray-50 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-primary-300 hover:bg-primary-50 transition-colors">
                  <Users className="w-4 h-4 text-primary-500" />
                  {a}
                </span>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
