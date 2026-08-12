import { getCategoryTheme } from '../../data/categoryColors'

interface ModuleSceneCharacterProps {
  category: string
  moduleName: string
  className?: string
}

function categoryKey(category: string): string {
  return category.replace(/\s+/g, '-').toLowerCase()
}

/** Alternate animated scene characters for module headers (distinct from Righty mascot). */
export default function ModuleSceneCharacter({ category, moduleName, className = '' }: ModuleSceneCharacterProps) {
  const theme = getCategoryTheme(category)
  const key = categoryKey(category)

  return (
    <div className={`relative inline-flex flex-col items-center module-scene-container ${className}`} aria-hidden="true">
      <div className="module-scene-bubble absolute -top-1 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap">
        <span className="inline-block px-3 py-1.5 rounded-full bg-white/95 text-[11px] font-bold text-slate-700 shadow-lg border border-white/80">
          {moduleName.split(' ')[0]} Flow
        </span>
      </div>
      <svg viewBox="0 0 200 200" className="w-36 h-36 md:w-44 md:h-44 module-scene-float drop-shadow-2xl">
        <defs>
          <linearGradient id={`scene-bg-${key}`} x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.08" />
          </linearGradient>
          <filter id={`scene-glow-${key}`}>
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="100" cy="100" r="88" fill={`url(#scene-bg-${key})`} className="module-scene-pulse" />
        {renderCategoryScene(category, key)}
        <circle cx="100" cy="100" r="72" fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="2" className="module-scene-orbit-ring" />
      </svg>
      <span className={`mt-2 text-[10px] font-bold uppercase tracking-widest ${theme.badge.includes('text-') ? 'text-white/80' : 'text-white/80'}`}>
        Smart Module
      </span>
    </div>
  )
}

function renderCategoryScene(category: string, key: string) {
  const glow = `url(#scene-glow-${key})`
  switch (category) {
    case 'Talent Acquisition':
      return (
        <g filter={glow}>
          <circle cx="100" cy="100" r="28" fill="#8b5cf6" className="module-scene-core" />
          <circle cx="100" cy="58" r="10" fill="#c4b5fd" className="module-scene-node" />
          <circle cx="142" cy="100" r="10" fill="#a78bfa" className="module-scene-node-delay" />
          <circle cx="100" cy="142" r="10" fill="#ddd6fe" className="module-scene-node-delay-2" />
          <circle cx="58" cy="100" r="10" fill="#7c3aed" className="module-scene-node" />
          <path d="M100 72 L100 128 M72 100 L128 100" stroke="white" strokeOpacity="0.5" strokeWidth="2" className="module-scene-scan" />
        </g>
      )
    case 'Workforce Management':
      return (
        <g filter={glow}>
          <rect x="62" y="70" width="76" height="60" rx="14" fill="#10b981" className="module-scene-core" />
          <circle cx="100" cy="100" r="18" fill="none" stroke="white" strokeWidth="3" className="module-scene-clock-hand" />
          <line x1="100" y1="100" x2="100" y2="86" stroke="white" strokeWidth="3" strokeLinecap="round" className="module-scene-clock-hand" />
          <circle cx="148" cy="72" r="8" fill="#34d399" className="module-scene-node" />
          <circle cx="52" cy="128" r="8" fill="#6ee7b7" className="module-scene-node-delay" />
        </g>
      )
    case 'Performance & Growth':
      return (
        <g filter={glow}>
          <path d="M55 135 L85 105 L110 120 L145 75" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" fill="none" className="module-scene-chart-line" />
          <circle cx="145" cy="75" r="12" fill="#fb923c" className="module-scene-core" />
          <polygon points="145,63 151,77 139,77" fill="white" className="module-scene-spark" />
          <rect x="60" y="118" width="14" height="22" rx="4" fill="#fdba74" className="module-scene-bar" />
          <rect x="82" y="108" width="14" height="32" rx="4" fill="#f97316" className="module-scene-bar-delay" />
          <rect x="104" y="98" width="14" height="42" rx="4" fill="#ea580c" className="module-scene-bar-delay-2" />
        </g>
      )
    case 'Employee Lifecycle':
      return (
        <g filter={glow}>
          <circle cx="70" cy="100" r="16" fill="#f43f5e" className="module-scene-node" />
          <circle cx="100" cy="100" r="20" fill="#fb7185" className="module-scene-core" />
          <circle cx="130" cy="100" r="16" fill="#fda4af" className="module-scene-node-delay" />
          <path d="M86 100 H114" stroke="white" strokeWidth="3" strokeLinecap="round" className="module-scene-flow" />
          <path d="M70 72 Q100 52 130 72" stroke="white" strokeOpacity="0.6" strokeWidth="2" fill="none" className="module-scene-flow-delay" />
          <path d="M70 128 Q100 148 130 128" stroke="white" strokeOpacity="0.6" strokeWidth="2" fill="none" className="module-scene-flow-delay-2" />
        </g>
      )
    case 'Intelligence & Insights':
      return (
        <g filter={glow}>
          <circle cx="100" cy="100" r="26" fill="#6366f1" className="module-scene-core" />
          <circle cx="72" cy="78" r="9" fill="#818cf8" className="module-scene-node" />
          <circle cx="128" cy="78" r="9" fill="#a5b4fc" className="module-scene-node-delay" />
          <circle cx="72" cy="122" r="9" fill="#4f46e5" className="module-scene-node-delay-2" />
          <circle cx="128" cy="122" r="9" fill="#c7d2fe" className="module-scene-node" />
          <path d="M82 88 L100 100 L118 88 M82 112 L100 100 L118 112" stroke="white" strokeWidth="2" fill="none" className="module-scene-pulse" />
        </g>
      )
    default:
      return (
        <g filter={glow}>
          <rect x="68" y="68" width="64" height="64" rx="18" fill="#2563eb" className="module-scene-core" />
          <circle cx="100" cy="92" r="12" fill="white" fillOpacity="0.9" />
          <path d="M82 118 Q100 132 118 118" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="148" cy="72" r="7" fill="#38bdf8" className="module-scene-node" />
          <circle cx="52" cy="128" r="7" fill="#60a5fa" className="module-scene-node-delay" />
        </g>
      )
  }
}
