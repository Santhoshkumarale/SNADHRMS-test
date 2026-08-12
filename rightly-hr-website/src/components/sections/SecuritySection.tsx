import { Shield, Lock, Key, FileCheck, Eye, Fingerprint } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimateOnScroll from '../animations/AnimateOnScroll'
import { securityFeatures, roles } from '../../data/features'

const securityIcons = [Shield, Lock, Key, FileCheck, Eye, Fingerprint]

export default function SecuritySection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Secure. Reliable. Built for Enterprise HR."
          subtitle="Enterprise-grade security with role-based access control and comprehensive audit tracking."
        />
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="grid sm:grid-cols-2 gap-4">
            {securityFeatures.slice(0, 6).map((f, i) => {
              const Icon = securityIcons[i]
              const colors = ['from-blue-500 to-cyan-400', 'from-violet-500 to-purple-400', 'from-emerald-500 to-teal-400', 'from-amber-500 to-orange-400', 'from-rose-500 to-pink-400', 'from-indigo-500 to-blue-400']
              return (
                <AnimateOnScroll key={f} variant="fade-up" delay={i * 70}>
                  <div className="card-glow flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className={`w-10 h-10 bg-gradient-to-br ${colors[i]} rounded-lg flex items-center justify-center shrink-0 shadow-sm`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm text-slate-700 font-medium pt-2">{f}</span>
                  </div>
                </AnimateOnScroll>
              )
            })}
          </div>
          <AnimateOnScroll variant="fade-left">
            <div className="rounded-2xl p-8 border border-slate-100 shadow-xl bg-gradient-to-br from-slate-900 to-primary-900 text-white h-full">
              <h3 className="font-bold text-xl mb-2">Roles & Permissions</h3>
              <p className="text-slate-400 text-sm mb-6">Configurable permissions for every role across all modules.</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {roles.map((role) => (
                  <span key={role} className="px-3 py-1.5 bg-white/10 border border-white/15 text-white/90 text-xs font-semibold rounded-lg">{role}</span>
                ))}
              </div>
              <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                <p className="text-slate-400 text-xs mb-2 uppercase tracking-wider">Permission Model</p>
                <p className="font-mono text-cyan-300 text-sm mb-4">Role → Module → Permission</p>
                <div className="flex flex-wrap gap-2">
                  {['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export'].map((p) => (
                    <span key={p} className="px-2.5 py-1 bg-gradient-to-r from-primary-600/50 to-violet-600/50 border border-white/10 rounded-lg text-xs text-white/90">{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
