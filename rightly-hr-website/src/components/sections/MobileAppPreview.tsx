import { useEffect, useState } from 'react'
import { Bell, Calendar, CheckCircle2, Clock, Home } from 'lucide-react'
import { mobileScreens } from '../../data/mobileApp'

const tabs = [
  { icon: Home, label: 'Home' },
  { icon: Calendar, label: 'Leave' },
  { icon: CheckCircle2, label: 'Approvals' },
]

export default function MobileAppPreview() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % mobileScreens.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [])

  const screen = mobileScreens[active]

  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="absolute -inset-8 bg-gradient-to-br from-primary-400/25 via-violet-400/20 to-cyan-400/20 rounded-[3rem] blur-2xl" aria-hidden="true" />
      <div className="relative animate-dashboard-float rounded-[2.5rem] border-[3px] border-slate-800 bg-slate-900 p-3 shadow-2xl shadow-primary-900/30">
        <div className="mx-auto mb-3 h-6 w-24 rounded-full bg-slate-800" aria-hidden="true" />
        <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#1e3a8a] via-[#4338ca] to-[#5b21b6] min-h-[480px] flex flex-col">
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <div>
              <p className="text-[10px] text-white/60 uppercase tracking-wider">Rightly HR</p>
              <p className="text-sm font-bold text-white">{screen.title}</p>
            </div>
            <div className="relative">
              <Bell className="w-5 h-5 text-white/80" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-400" />
            </div>
          </div>

          <div className="px-5 pb-4">
            <p className="text-lg font-bold text-white mb-4">{screen.greeting}</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {screen.cards.map((card) => (
                <div key={card.label} className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-sm">
                  <p className="text-xl font-bold text-white">{card.value}</p>
                  <p className="text-[10px] text-white/70 font-medium mt-1">{card.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {screen.rows.map((row) => (
                <div key={row} className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/10 px-3 py-2.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  <span className="text-xs text-white/90 font-medium">{row}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto border-t border-white/10 bg-black/20 px-2 py-2">
            <div className="grid grid-cols-3 gap-1">
              {tabs.map((tab, i) => {
                const Icon = tab.icon
                const on = i === active
                return (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`flex flex-col items-center gap-1 rounded-xl py-2 transition-colors ${on ? 'text-white bg-white/15' : 'text-white/50'}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-[9px] font-semibold">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-5">
        {mobileScreens.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Show ${s.title} screen`}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${i === active ? 'w-6 bg-primary-600' : 'w-2 bg-slate-300'}`}
          />
        ))}
      </div>
    </div>
  )
}
