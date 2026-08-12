import { useEffect } from 'react'
import {
  Smartphone,
  Shield,
  Bell,
  RefreshCw,
  Download,
  CheckCircle2,
  Users,
  User,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import AnimateOnScroll from '../components/animations/AnimateOnScroll'
import SectionBackdrop from '../components/animations/SectionBackdrop'
import MobileAppPreview from '../components/sections/MobileAppPreview'
import { pageHeroes } from '../data/heroConfig'
import {
  mobileAppStats,
  employeeAppFeatures,
  managerAppFeatures,
  mobileHighlights,
} from '../data/mobileApp'

export default function MobileApp() {
  useEffect(() => {
    document.title = 'Mobile App – Rightly HR HRMS'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Rightly HR mobile app for iOS and Android — attendance, leave, approvals, timesheets, and HR self-service on the go.',
      )
    }
  }, [])

  const hero = pageHeroes.mobileApp

  return (
    <>
      <PageHero
        title="HR in Your Pocket"
        subtitle="The Rightly HR mobile app keeps employees and managers connected to every HR workflow — anywhere, anytime."
        badge="iOS & Android"
        variant={hero.variant}
        heroImage={hero.image}
        heroImageAlt={hero.imageAlt}
        showMascot
        mascotVariant="mobile-app"
        showMascotBubble
      />

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll variant="fade-right">
              <SectionHeading
                title="Workforce HR, Always Within Reach"
                subtitle="Give your team a secure mobile experience synced with the same Rightly HR platform used on the web."
              />
              <div className="grid grid-cols-2 gap-4 mb-8">
                {mobileAppStats.map((stat, i) => (
                  <AnimateOnScroll key={stat.label} variant="zoom-in" delay={i * 70}>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center card-glow">
                      <p className="text-2xl font-extrabold text-primary-700">{stat.value}</p>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-1">{stat.label}</p>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>
              <ul className="space-y-3 mb-8">
                {mobileHighlights.map((item, i) => (
                  <AnimateOnScroll key={item} variant="fade-right" delay={i * 60}>
                    <li className="flex items-center gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      <span className="font-medium">{item}</span>
                    </li>
                  </AnimateOnScroll>
                ))}
              </ul>
              <AnimateOnScroll variant="fade-up" delay={200}>
                <div className="flex flex-wrap gap-3">
                  <StoreBadge label="App Store" sub="Download on the" />
                  <StoreBadge label="Google Play" sub="Get it on" />
                </div>
                <p className="text-xs text-slate-400 mt-4">Store links available on request during enterprise rollout.</p>
              </AnimateOnScroll>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fade-left">
              <MobileAppPreview />
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-cool relative overflow-hidden">
        <SectionBackdrop variant="violet" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Built for Employees & Managers"
            subtitle="Role-based mobile experiences that mirror your web HRMS permissions and workflows."
            centered
          />
          <div className="grid lg:grid-cols-2 gap-8 mt-4">
            <FeaturePanel
              icon={<User className="w-6 h-6" />}
              title="Employee App"
              gradient="from-blue-600 via-primary-600 to-cyan-500"
              features={employeeAppFeatures}
              delay={0}
            />
            <FeaturePanel
              icon={<Users className="w-6 h-6" />}
              title="Manager App"
              gradient="from-violet-600 via-secondary-600 to-fuchsia-500"
              features={managerAppFeatures}
              delay={120}
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden">
        <SectionBackdrop variant="cool" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Secure & Synced with Your HRMS"
            subtitle="Mobile access backed by the same enterprise security model as the Rightly HR web platform."
            centered
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
            {[
              { icon: Shield, title: 'Secure Login', desc: 'Biometric unlock and session protection for every device.' },
              { icon: RefreshCw, title: 'Live Sync', desc: 'Real-time sync with web HRMS data and approval workflows.' },
              { icon: Bell, title: 'Smart Alerts', desc: 'Push notifications for approvals, reminders, and HR updates.' },
              { icon: Smartphone, title: 'Native Experience', desc: 'Fast, responsive UI designed for everyday HR tasks on mobile.' },
            ].map((item, i) => (
              <AnimateOnScroll key={item.title} variant="fade-up" delay={i * 80}>
                <div className="card-glow h-full rounded-2xl border border-slate-100 bg-white p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 text-white shadow-md">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to mobilize your HR team?"
        subtitle="Request a demo to see the Rightly HR mobile app alongside the full HRMS platform."
      />
    </>
  )
}

function StoreBadge({ sub, label }: { sub: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-900 px-4 py-2.5 text-white shadow-md">
      <Download className="w-5 h-5 text-white/80" />
      <div className="text-left leading-tight">
        <p className="text-[10px] text-white/70">{sub}</p>
        <p className="text-sm font-bold">{label}</p>
      </div>
    </div>
  )
}

function FeaturePanel({
  icon,
  title,
  gradient,
  features,
  delay,
}: {
  icon: React.ReactNode
  title: string
  gradient: string
  features: { title: string; desc: string }[]
  delay: number
}) {
  return (
    <AnimateOnScroll variant="fade-up" delay={delay}>
      <div className="card-glow h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className={`bg-gradient-to-r ${gradient} p-6 text-white relative overflow-hidden`}>
          <div className="absolute top-0 right-0 h-32 w-32 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10" />
          <div className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
            {icon}
          </div>
          <h3 className="relative text-xl font-bold">{title}</h3>
        </div>
        <ul className="space-y-4 p-6">
          {features.map((f) => (
            <li key={f.title}>
              <p className="font-semibold text-slate-900">{f.title}</p>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">{f.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </AnimateOnScroll>
  )
}
