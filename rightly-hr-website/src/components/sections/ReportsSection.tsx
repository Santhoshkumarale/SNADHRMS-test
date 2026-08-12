import { BarChart3, PieChart, TrendingUp, Users } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'

const reportCards = [
  { label: 'Employee Reports', icon: Users, gradient: 'from-blue-500 to-cyan-400' },
  { label: 'Attendance Reports', icon: BarChart3, gradient: 'from-emerald-500 to-teal-400' },
  { label: 'Leave Reports', icon: PieChart, gradient: 'from-violet-500 to-purple-400' },
  { label: 'Hiring Trends', icon: TrendingUp, gradient: 'from-amber-500 to-orange-400' },
]

export default function ReportsSection() {
  return (
    <section className="py-24 gradient-section-alt relative overflow-hidden">
      <div className="absolute top-10 left-10 w-64 h-64 bg-blue-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Turn HR Data Into Actionable Insights"
          subtitle="Generate comprehensive reports and analyze workforce data to drive better organizational decisions."
        />
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="grid grid-cols-2 gap-4">
            {reportCards.map((r, i) => (
              <AnimateOnScroll key={r.label} variant="fade-up" delay={i * 80}>
                <div className="card-glow bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                  <div className={`w-12 h-12 bg-gradient-to-br ${r.gradient} rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                    <r.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-bold text-slate-900">{r.label}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
          <AnimateOnScroll variant="scale">
            <div className="rounded-2xl p-7 border border-white shadow-xl bg-gradient-to-br from-white to-primary-50">
              <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Workforce Analytics Dashboard
              </h3>
              <div className="space-y-5">
                <ChartBar label="Employee Distribution" values={[65, 25, 10]} colors={['bg-blue-500', 'bg-violet-500', 'bg-cyan-400']} />
                <ChartBar label="Department Distribution" values={[40, 30, 20, 10]} colors={['bg-primary-600', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-400']} />
                <ChartBar label="Attendance Trends" values={[92, 94, 91, 95, 93]} colors={['bg-emerald-500']} single />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}

function ChartBar({ label, values, colors, single }: { label: string; values: number[]; colors: string[]; single?: boolean }) {
  return (
    <div>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">{label}</p>
      <div className="flex gap-1.5 items-end h-14">
        {values.map((v, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-md ${single ? colors[0] : colors[i % colors.length]} transition-all hover:opacity-80`}
            style={{ height: `${single ? v : v * 1.2}%` }}
          />
        ))}
      </div>
    </div>
  )
}
