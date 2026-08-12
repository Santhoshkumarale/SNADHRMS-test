import { Users, Calendar, Clock, DollarSign, UserPlus, BarChart3, CheckCircle } from 'lucide-react'
import Button from '../ui/Button'
import FloatingOrbs from '../animations/FloatingOrbs'
import AnimatedCounter from '../animations/AnimatedCounter'
import AnimatedProgress from '../animations/AnimatedProgress'
import Logo from '../ui/Logo'
import HumanGuideCharacter from '../mascot/HumanGuideCharacter'

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero gradient-mesh min-h-[90vh] flex items-center">
      <FloatingOrbs />
      <div className="orb orb-4" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="animate-fade-in-up inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 border border-slate-200/80 shadow-sm mb-6">
              <Logo height={22} />
              <span className="text-sm font-semibold text-slate-600 hidden sm:inline">Enterprise HRMS Platform</span>
            </div>
            <h1 className="animate-fade-in-up-delay text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Transform Your HR Operations with{' '}
              <span className="gradient-brand-text text-gradient-animate">Rightly HR</span>
            </h1>
            <p className="animate-fade-in-up-delay-2 text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              An intelligent, unified HRMS platform designed to simplify HR processes, empower employees, and help organizations manage their workforce efficiently.
            </p>
            <div className="animate-fade-in-up-delay-2 flex flex-col sm:flex-row gap-4 mb-8">
              <Button to="/request-demo" size="lg" className="btn-shimmer">Request a Demo</Button>
              <Button to="/modules" variant="outline" size="lg">Explore Modules</Button>
            </div>
            <div className="animate-fade-in-up-delay-3 flex flex-wrap gap-4 text-sm text-slate-500">
              {['No credit card', 'Free demo', '18+ modules'].map((tag) => (
                <span key={tag} className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" /> {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-fade-in-up-delay-2 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-400/20 via-violet-400/20 to-teal-400/20 rounded-3xl blur-2xl" aria-hidden="true" />
            <DashboardPreview />
            <div className="absolute -bottom-6 -left-8 lg:-left-14 z-10 hidden sm:block">
              <HumanGuideCharacter variant="default" size="hero" showBubble />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function DashboardPreview() {
  const stats = [
    { label: 'Total Employees', end: 1248, icon: Users, gradient: 'from-blue-500 to-cyan-400' },
    { label: 'On Leave Today', end: 23, icon: Calendar, gradient: 'from-amber-500 to-orange-400' },
    { label: 'Pending Approvals', end: 12, icon: CheckCircle, gradient: 'from-rose-500 to-pink-400' },
    { label: 'New Joiners', end: 8, icon: UserPlus, gradient: 'from-emerald-500 to-teal-400' },
  ]

  const modules = [
    { name: 'Attendance', pct: 94, icon: Clock, color: 'from-emerald-500 to-teal-400' },
    { name: 'Payroll', pct: 88, icon: DollarSign, color: 'from-blue-500 to-cyan-400' },
    { name: 'Recruitment', pct: 72, icon: UserPlus, color: 'from-violet-500 to-purple-400' },
    { name: 'Reports', pct: 96, icon: BarChart3, color: 'from-amber-500 to-orange-400' },
  ]

  return (
    <div className="animate-dashboard-float relative glass-card rounded-2xl shadow-2xl shadow-primary-900/10 p-6 border border-white/80">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-slate-900">HR Dashboard</h3>
          <p className="text-xs text-slate-500">Real-time workforce overview</p>
        </div>
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-slate-50/80 rounded-xl p-4 hover:bg-white transition-colors border border-slate-100/80">
            <div className={`w-9 h-9 bg-gradient-to-br ${s.gradient} rounded-lg flex items-center justify-center mb-2 shadow-sm`}>
              <s.icon className="w-4 h-4 text-white" />
            </div>
            <p className="text-2xl font-bold text-slate-900">
              <AnimatedCounter end={s.end} />
            </p>
            <p className="text-xs text-slate-500 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3.5 pt-2 border-t border-slate-100">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Modules</p>
        {modules.map((m, i) => (
          <div key={m.name} className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${m.color} flex items-center justify-center`}>
              <m.icon className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm text-slate-700 font-medium w-24">{m.name}</span>
            <AnimatedProgress value={m.pct} delay={i * 200} barClassName={`bg-gradient-to-r ${m.color}`} />
            <span className="text-xs font-bold text-slate-500 w-8">{m.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
