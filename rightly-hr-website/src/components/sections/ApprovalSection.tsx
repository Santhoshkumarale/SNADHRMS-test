import { Check, X } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import { approvalTypes } from '../../data/features'

const statusColors = ['bg-amber-100 text-amber-700 border-amber-200', 'bg-violet-100 text-violet-700 border-violet-200', 'bg-blue-100 text-blue-700 border-blue-200', 'bg-emerald-100 text-emerald-700 border-emerald-200']

export default function ApprovalSection() {
  return (
    <section className="py-24 bg-surface-cool relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="One Place to Manage HR Approvals"
          subtitle="Centralize all approval workflows in a single dashboard for faster decision-making."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {approvalTypes.map((item, i) => (
            <AnimateOnScroll key={item.type} variant="fade-up" delay={i * 100}>
              <div className="card-glow bg-white rounded-2xl p-5 border border-slate-100 shadow-sm h-full">
                <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full border mb-3 ${statusColors[i]}`}>{item.status}</span>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{item.type}</h3>
                <p className="text-sm text-slate-600 mb-0.5">{item.employee}</p>
                <p className="text-xs text-slate-400 mb-4">{item.date}</p>
                <div className="flex gap-2">
                  <button type="button" className="flex-1 flex items-center justify-center gap-1 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold rounded-xl hover:opacity-90 hover:scale-105 transition-all shadow-sm">
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button type="button" className="flex-1 flex items-center justify-center gap-1 py-2.5 bg-slate-100 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-200 transition-all">
                    <X className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
