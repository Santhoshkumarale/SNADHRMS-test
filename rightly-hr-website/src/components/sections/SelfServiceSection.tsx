import { User, Users, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import { employeeSelfService, managerSelfService } from '../../data/features'

export default function SelfServiceSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Empower Your Workforce"
          subtitle="Dedicated self-service portals for employees and managers to handle HR tasks independently."
        />
        <AnimateOnScroll variant="fade-up" className="mb-10">
          <Link
            to="/mobile-app"
            className="card-glow flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-primary-100 bg-gradient-to-r from-primary-50 to-violet-50 p-5 sm:p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-violet-600 text-white shadow-md">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Also available on mobile</p>
                <p className="text-sm text-slate-600">Attendance, leave, approvals, and HR self-service in the Rightly HR app.</p>
              </div>
            </div>
            <span className="text-sm font-semibold text-primary-700 shrink-0">Explore Mobile App →</span>
          </Link>
        </AnimateOnScroll>
        <div className="grid md:grid-cols-2 gap-8">
          <ServiceCard
            icon={<User className="w-6 h-6" />}
            title="Employee Self-Service"
            items={employeeSelfService}
            gradient="from-blue-600 via-primary-600 to-cyan-500"
            delay={0}
          />
          <ServiceCard
            icon={<Users className="w-6 h-6" />}
            title="Manager Self-Service"
            items={managerSelfService}
            gradient="from-violet-600 via-secondary-600 to-fuchsia-500"
            delay={150}
          />
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ icon, title, items, gradient, delay }: { icon: React.ReactNode; title: string; items: string[]; gradient: string; delay: number }) {
  return (
    <AnimateOnScroll variant="fade-up" delay={delay}>
      <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-full card-glow">
        <div className={`bg-gradient-to-r ${gradient} p-7 text-white relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center mb-4">{icon}</div>
          <h3 className="text-xl font-bold relative">{title}</h3>
        </div>
        <ul className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50/50">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-slate-700 p-2 rounded-lg hover:bg-white transition-colors">
              <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${gradient}`} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </AnimateOnScroll>
  )
}
