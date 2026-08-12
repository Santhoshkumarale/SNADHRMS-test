import { resolveMascotTheme } from './moduleMascots'
import type { MascotProp, MascotTheme } from './mascotConfig'

interface HRAssistantMascotProps {
  variant?: string
  category?: string
  size?: 'hero' | 'module' | 'compact' | 'mini'
  showBubble?: boolean
  bubbleText?: string
  className?: string
}

const sizeMap = {
  hero: { width: 220, height: 280 },
  module: { width: 160, height: 200 },
  compact: { width: 120, height: 150 },
  mini: { width: 84, height: 108 },
}

function PropIcon({ prop, color }: { prop: MascotProp; color: string }) {
  switch (prop) {
    case 'clipboard':
      return (
        <g className="mascot-prop-float">
          <rect x="0" y="0" width="28" height="36" rx="4" fill="white" stroke={color} strokeWidth="2" />
          <rect x="8" y="-4" width="12" height="6" rx="2" fill={color} />
          <line x1="6" y1="12" x2="22" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <line x1="6" y1="20" x2="18" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        </g>
      )
    case 'mail':
      return (
        <g className="mascot-prop-float">
          <rect x="2" y="6" width="26" height="18" rx="3" fill="white" stroke={color} strokeWidth="2" />
          <path d="M2 8 L15 17 L28 8" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )
    case 'demo':
      return (
        <g className="mascot-prop-float">
          <rect x="4" y="4" width="22" height="22" rx="4" fill="white" stroke={color} strokeWidth="2" />
          <polygon points="13,10 20,14 13,18" fill={color} />
        </g>
      )
    case 'mobile':
      return (
        <g className="mascot-prop-float">
          <rect x="8" y="2" width="14" height="26" rx="3" fill="white" stroke={color} strokeWidth="2" />
          <circle cx="15" cy="24" r="1.5" fill={color} />
          <rect x="10" y="6" width="10" height="14" rx="1" fill={color} opacity="0.2" />
        </g>
      )
    case 'document':
      return (
        <g className="mascot-prop-float">
          <path d="M6 2 L20 2 L26 8 L26 30 L6 30 Z" fill="white" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 2 L20 8 L26 8" fill="none" stroke={color} strokeWidth="2" />
          <line x1="10" y1="16" x2="22" y2="16" stroke={color} strokeWidth="2" opacity="0.5" />
          <line x1="10" y1="22" x2="18" y2="22" stroke={color} strokeWidth="2" opacity="0.35" />
        </g>
      )
    case 'calendar':
      return (
        <g className="mascot-prop-float">
          <rect x="4" y="6" width="24" height="22" rx="3" fill="white" stroke={color} strokeWidth="2" />
          <line x1="4" y1="12" x2="28" y2="12" stroke={color} strokeWidth="2" />
          <line x1="10" y1="4" x2="10" y2="8" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="4" x2="22" y2="8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </g>
      )
    case 'users':
      return (
        <g className="mascot-prop-float">
          <circle cx="11" cy="10" r="5" fill={color} opacity="0.8" />
          <circle cx="21" cy="12" r="4" fill={color} opacity="0.5" />
          <path d="M4 26 Q11 20 18 26" fill={color} opacity="0.35" />
          <path d="M14 26 Q21 22 28 26" fill={color} opacity="0.25" />
        </g>
      )
    case 'gift':
      return (
        <g className="mascot-prop-float">
          <rect x="5" y="14" width="22" height="14" rx="2" fill="white" stroke={color} strokeWidth="2" />
          <rect x="4" y="10" width="24" height="6" rx="2" fill={color} opacity="0.5" />
          <line x1="16" y1="10" x2="16" y2="28" stroke={color} strokeWidth="2" />
        </g>
      )
    case 'laptop':
      return (
        <g className="mascot-prop-float">
          <rect x="6" y="6" width="20" height="14" rx="2" fill="white" stroke={color} strokeWidth="2" />
          <path d="M2 22 L30 22 L26 26 L6 26 Z" fill={color} opacity="0.35" stroke={color} strokeWidth="1.5" />
        </g>
      )
    case 'shield':
      return (
        <g className="mascot-prop-float">
          <path d="M16 2 L28 8 L28 18 Q28 28 16 32 Q4 28 4 18 L4 8 Z" fill="white" stroke={color} strokeWidth="2" />
          <path d="M11 16 L14 19 L21 12" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )
    case 'logout':
      return (
        <g className="mascot-prop-float">
          <path d="M12 4 L12 20 M12 12 L20 12 M20 12 L17 9 M20 12 L17 15" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="4" y="4" width="8" height="20" rx="2" fill="none" stroke={color} strokeWidth="2" />
        </g>
      )
    case 'dollar':
      return (
        <g className="mascot-prop-float">
          <circle cx="16" cy="16" r="13" fill="white" stroke={color} strokeWidth="2.5" />
          <text x="16" y="21" textAnchor="middle" fill={color} fontSize="14" fontWeight="bold">$</text>
        </g>
      )
    case 'target':
      return (
        <g className="mascot-prop-float">
          <circle cx="16" cy="16" r="12" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="16" cy="16" r="7" fill="none" stroke={color} strokeWidth="2" opacity="0.6" />
          <circle cx="16" cy="16" r="3" fill={color} />
        </g>
      )
    case 'trending':
      return (
        <g className="mascot-prop-float">
          <polyline points="4,24 12,16 18,20 28,8" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="22,8 28,8 28,14" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )
    case 'spreadsheet':
      return (
        <g className="mascot-prop-float">
          <rect x="4" y="4" width="24" height="24" rx="3" fill="white" stroke={color} strokeWidth="2" />
          <line x1="4" y1="12" x2="28" y2="12" stroke={color} strokeWidth="1.5" opacity="0.5" />
          <line x1="4" y1="20" x2="28" y2="20" stroke={color} strokeWidth="1.5" opacity="0.5" />
          <line x1="14" y1="4" x2="14" y2="28" stroke={color} strokeWidth="1.5" opacity="0.5" />
        </g>
      )
    case 'home':
      return (
        <g className="mascot-prop-float">
          <path d="M16 4 L28 14 L28 28 L4 28 L4 14 Z" fill="white" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <rect x="12" y="18" width="8" height="10" fill={color} opacity="0.35" />
        </g>
      )
    case 'search':
      return (
        <g className="mascot-prop-float">
          <circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeWidth="3" />
          <line x1="18" y1="18" x2="26" y2="26" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 'clock':
      return (
        <g className="mascot-prop-float">
          <circle cx="14" cy="14" r="13" fill="white" stroke={color} strokeWidth="2.5" />
          <line x1="14" y1="14" x2="14" y2="7" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="14" y1="14" x2="19" y2="14" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )
    case 'chart':
      return (
        <g className="mascot-prop-float">
          <rect x="2" y="18" width="6" height="10" rx="2" fill={color} opacity="0.6" />
          <rect x="11" y="12" width="6" height="16" rx="2" fill={color} opacity="0.8" />
          <rect x="20" y="6" width="6" height="22" rx="2" fill={color} />
        </g>
      )
    case 'cycle':
      return (
        <g className="mascot-prop-float">
          <path d="M14 4 A10 10 0 1 1 6 18" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="4,14 8,18 8,10" fill={color} />
        </g>
      )
    case 'brain':
      return (
        <g className="mascot-prop-float">
          <ellipse cx="14" cy="14" rx="12" ry="10" fill="white" stroke={color} strokeWidth="2" />
          <path d="M8 14 Q14 8 20 14 Q14 20 8 14" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
        </g>
      )
    default:
      return (
        <g className="mascot-sparkle-group">
          <polygon className="mascot-sparkle" points="14,2 16,10 24,12 16,14 14,22 12,14 4,12 12,10" fill={color} />
        </g>
      )
  }
}

export default function HRAssistantMascot({
  variant = 'default',
  category,
  size = 'hero',
  showBubble = false,
  bubbleText,
  className = '',
}: HRAssistantMascotProps) {
  const theme = resolveMascotTheme(variant, category)
  const dims = sizeMap[size]
  const bubble = bubbleText ?? theme.bubbleText
  const wave = size === 'hero' || size === 'module'

  return (
    <div
      className={`relative inline-flex flex-col items-center mascot-container ${className}`}
      style={{ width: dims.width, height: dims.height }}
      aria-hidden="true"
    >
      {showBubble && bubble && size !== 'mini' && (
        <div className="mascot-bubble absolute -top-2 left-1/2 -translate-x-1/2 z-10 max-w-[200px]">
          <span className="text-[10px] font-bold text-slate-700 px-3 py-1.5 bg-white rounded-full shadow-lg border border-slate-100 block text-center leading-snug">
            {bubble}
          </span>
        </div>
      )}

      <svg
        viewBox="0 0 200 260"
        width={dims.width}
        height={dims.height}
        className="mascot-float drop-shadow-2xl"
        style={{ filter: `drop-shadow(0 12px 24px ${theme.glow})` }}
      >
        <defs>
          <linearGradient id={`body-${theme.themeKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.primary} />
            <stop offset="100%" stopColor={theme.secondary} />
          </linearGradient>
          <linearGradient id={`face-${theme.themeKey}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f0f4ff" />
          </linearGradient>
          <radialGradient id={`glow-${theme.themeKey}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={theme.secondary} stopOpacity="0.5" />
            <stop offset="100%" stopColor={theme.primary} stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="100" cy="130" rx="70" ry="80" fill={`url(#glow-${theme.themeKey})`} className="mascot-glow-pulse" />
        <line x1="100" y1="42" x2="100" y2="22" stroke={theme.primary} strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="18" r="7" fill={theme.secondary} className="mascot-antenna-blink" />
        <rect x="55" y="42" width="90" height="78" rx="28" fill={`url(#face-${theme.themeKey})`} stroke={theme.primary} strokeWidth="3" />
        <ellipse cx="82" cy="78" rx="10" ry="12" fill="#1e293b" className="mascot-eye-left" />
        <ellipse cx="118" cy="78" rx="10" ry="12" fill="#1e293b" className="mascot-eye-right" />
        <circle cx="85" cy="74" r="3.5" fill="white" />
        <circle cx="121" cy="74" r="3.5" fill="white" />
        <path d="M78 98 Q100 112 122 98" fill="none" stroke={theme.primary} strokeWidth="3" strokeLinecap="round" />
        <rect x="62" y="125" width="76" height="72" rx="20" fill={`url(#body-${theme.themeKey})`} />
        <rect x="82" y="145" width="36" height="28" rx="8" fill="white" fillOpacity="0.25" />
        <text x="100" y="164" textAnchor="middle" fill="white" fontSize={theme.badge.length > 3 ? 10 : 13} fontWeight="bold" fontFamily="system-ui, sans-serif">
          {theme.badge}
        </text>
        <g className={wave ? 'mascot-wave-arm' : ''}>
          <rect x="38" y="132" width="22" height="14" rx="7" fill={`url(#body-${theme.themeKey})`} transform="rotate(-20 49 139)" />
          <circle cx="34" cy="148" r="10" fill={`url(#face-${theme.themeKey})`} stroke={theme.primary} strokeWidth="2" />
        </g>
        <rect x="140" y="132" width="22" height="14" rx="7" fill={`url(#body-${theme.themeKey})`} transform="rotate(20 151 139)" />
        <circle cx="166" cy="148" r="10" fill={`url(#face-${theme.themeKey})`} stroke={theme.primary} strokeWidth="2" />
        <rect x="72" y="192" width="22" height="28" rx="10" fill={`url(#body-${theme.themeKey})`} />
        <rect x="106" y="192" width="22" height="28" rx="10" fill={`url(#body-${theme.themeKey})`} />
        <ellipse cx="83" cy="224" rx="14" ry="8" fill={theme.primary} opacity="0.8" />
        <ellipse cx="117" cy="224" rx="14" ry="8" fill={theme.primary} opacity="0.8" />
        <g transform="translate(148, 55)">
          <PropIcon prop={theme.prop} color={theme.secondary} />
        </g>
      </svg>

      {size !== 'compact' && size !== 'mini' && (
        <p className="text-center text-[10px] font-semibold mt-1 tracking-wide uppercase opacity-80" style={{ color: theme.primary }}>
          {theme.label}
        </p>
      )}
    </div>
  )
}

export type { MascotTheme }
