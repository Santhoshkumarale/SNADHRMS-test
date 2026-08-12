import { resolveHumanGuide } from './humanGuideConfig'
import { publicUrl } from '../../utils/publicUrl'

interface HumanGuideCharacterProps {
  variant?: string
  category?: string
  size?: 'hero' | 'module' | 'compact' | 'mini'
  showBubble?: boolean
  bubbleText?: string
  className?: string
}

const sizeMap = {
  hero: { width: 260, maxH: 340 },
  module: { width: 200, maxH: 280 },
  compact: { width: 150, maxH: 210 },
  mini: { width: 100, maxH: 140 },
}

export default function HumanGuideCharacter({
  variant,
  category,
  size = 'module',
  showBubble = false,
  bubbleText,
  className = '',
}: HumanGuideCharacterProps) {
  const guide = resolveHumanGuide(variant, category)
  const dims = sizeMap[size]
  const message = bubbleText ?? guide.bubbleText
  const svgId = (variant ?? 'default').replace(/\W+/g, '-')

  if (guide.photo) {
    return (
      <div className={`relative inline-flex flex-col items-center human-guide-container ${className}`}>
        {showBubble && message && (
          <div className="human-guide-bubble absolute -top-3 left-1/2 -translate-x-1/2 z-20 max-w-[220px]">
            <div className="rounded-2xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 shadow-xl border border-slate-100 text-center leading-snug">
              {message}
            </div>
            <div className="mx-auto mt-1 h-2 w-2 rotate-45 bg-white border-r border-b border-slate-100" />
          </div>
        )}
        <div
          className="human-guide-float human-guide-photo-wrap relative"
          style={{ width: dims.width, maxHeight: dims.maxH }}
        >
          <div
            className="absolute -inset-3 rounded-full opacity-60 blur-2xl human-guide-glow"
            style={{ background: `radial-gradient(circle, ${guide.shirt}55 0%, transparent 70%)` }}
            aria-hidden="true"
          />
          <img
            src={publicUrl(guide.photo)}
            alt={guide.label}
            className="relative w-full h-auto object-contain drop-shadow-2xl human-guide-photo"
            style={{ maxHeight: dims.maxH }}
          />
        </div>
        <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-white/80 drop-shadow">
          {guide.label}
        </span>
      </div>
    )
  }

  return (
    <div className={`relative inline-flex flex-col items-center human-guide-container ${className}`}>
      {showBubble && message && (
        <div className="human-guide-bubble absolute -top-3 left-1/2 -translate-x-1/2 z-20 max-w-[220px]">
          <div className="rounded-2xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 shadow-xl border border-slate-100 text-center leading-snug">
            {message}
          </div>
          <div className="mx-auto mt-1 h-2 w-2 rotate-45 bg-white border-r border-b border-slate-100" />
        </div>
      )}
      <svg
        viewBox="0 0 280 360"
        width={dims.width}
        className="human-guide-float drop-shadow-2xl"
        aria-label={guide.label}
        role="img"
      >
        <defs>
          <linearGradient id={`hg-shirt-${svgId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={guide.shirt} />
            <stop offset="100%" stopColor={guide.shirtShadow} />
          </linearGradient>
          <linearGradient id={`hg-skin-${svgId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={guide.skin} />
            <stop offset="100%" stopColor={guide.skinShadow} />
          </linearGradient>
          <radialGradient id={`hg-face-glow-${svgId}`} cx="50%" cy="35%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="140" cy="348" rx="72" ry="10" fill="#000" opacity="0.15" />

        {/* Legs / pants */}
        <rect x="98" y="248" width="36" height="95" rx="10" fill={guide.pants} />
        <rect x="146" y="248" width="36" height="95" rx="10" fill={guide.pants} />
        <rect x="92" y="330" width="46" height="16" rx="6" fill="#0f172a" />
        <rect x="142" y="330" width="46" height="16" rx="6" fill="#0f172a" />

        {/* Torso / shirt */}
        <path
          d="M88 175 Q140 155 192 175 L200 255 Q140 268 80 255 Z"
          fill={`url(#hg-shirt-${svgId})`}
        />
        <path d="M118 175 L118 230 M162 175 L162 230" stroke={guide.shirtShadow} strokeWidth="2" opacity="0.35" />
        {/* Collar */}
        <path d="M118 175 L140 195 L162 175" fill="none" stroke="#ffffff44" strokeWidth="3" strokeLinecap="round" />

        {/* Left arm (pocket) */}
        <path d="M78 182 Q58 210 62 248 Q68 258 82 252" fill={`url(#hg-shirt-${svgId})`} stroke={guide.shirtShadow} strokeWidth="1" />
        <circle cx="68" cy="252" r="14" fill={`url(#hg-skin-${svgId})`} />

        {/* Right arm — wave */}
        <g className="human-guide-wave-arm" style={{ transformOrigin: '200px 190px' }}>
          <path d="M200 182 Q228 170 248 148 Q258 132 252 118" fill="none" stroke={`url(#hg-skin-${svgId})`} strokeWidth="22" strokeLinecap="round" />
          <circle cx="252" cy="112" r="16" fill={`url(#hg-skin-${svgId})`} />
          {guide.prop === 'tablet' && (
            <g transform="translate(218, 128)">
              <rect x="0" y="0" width="36" height="28" rx="4" fill="#1e293b" stroke="#fff" strokeWidth="2" />
              <rect x="4" y="4" width="28" height="18" rx="2" fill={guide.shirt} opacity="0.6" />
            </g>
          )}
          {guide.prop === 'phone' && (
            <g transform="translate(230, 118)">
              <rect x="0" y="0" width="18" height="32" rx="4" fill="#1e293b" stroke="#fff" strokeWidth="1.5" />
              <rect x="3" y="5" width="12" height="20" rx="1" fill={guide.shirt} opacity="0.5" />
            </g>
          )}
        </g>

        {/* Prop in left hand area */}
        {guide.prop === 'clipboard' && (
          <g transform="translate(48, 218)" className="human-guide-prop-float">
            <rect x="0" y="0" width="28" height="36" rx="4" fill="#fff" stroke={guide.shirt} strokeWidth="2" />
            <rect x="8" y="-4" width="12" height="6" rx="2" fill={guide.shirt} />
          </g>
        )}
        {guide.prop === 'chart' && (
          <g transform="translate(44, 220)" className="human-guide-prop-float">
            <rect x="0" y="16" width="8" height="16" rx="2" fill={guide.shirt} />
            <rect x="12" y="8" width="8" height="24" rx="2" fill={guide.shirtShadow} />
            <rect x="24" y="0" width="8" height="32" rx="2" fill={guide.shirt} />
          </g>
        )}

        {/* Neck */}
        <rect x="124" y="158" width="32" height="24" rx="8" fill={`url(#hg-skin-${svgId})`} />

        {/* Head */}
        <ellipse cx="140" cy="118" rx="52" ry="58" fill={`url(#hg-skin-${svgId})`} />
        <ellipse cx="140" cy="118" rx="52" ry="58" fill={`url(#hg-face-glow-${svgId})`} />

        {/* Hair */}
        <path
          d="M88 108 Q92 52 140 48 Q188 52 192 108 Q185 78 140 72 Q95 78 88 108 Z"
          fill={guide.hair}
        />
        <path d="M188 95 Q210 110 205 135 Q198 120 188 108 Z" fill={guide.hair} />

        {/* Headset band */}
        {guide.headset && (
          <g>
            <path d="M86 118 Q140 88 194 118" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
            <rect x="76" y="112" width="18" height="28" rx="8" fill="#1e293b" />
            <rect x="186" y="112" width="18" height="28" rx="8" fill="#1e293b" />
            <path d="M82 128 Q68 132 66 148 L78 152 Q80 138 88 134" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <circle cx="64" cy="152" r="6" fill="#334155" />
          </g>
        )}

        {/* Glasses */}
        {guide.glasses && (
          <g>
            <rect x="108" y="108" width="28" height="22" rx="6" fill="none" stroke="#1e293b" strokeWidth="3" />
            <rect x="144" y="108" width="28" height="22" rx="6" fill="none" stroke="#1e293b" strokeWidth="3" />
            <line x1="136" y1="118" x2="144" y2="118" stroke="#1e293b" strokeWidth="2" />
            <line x1="108" y1="118" x2="98" y2="115" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
            <line x1="172" y1="118" x2="182" y2="115" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {/* Eyes */}
        <g className="human-guide-eye-left">
          <ellipse cx="122" cy="118" rx="6" ry="8" fill="#1e293b" />
          <circle cx="124" cy="115" r="2" fill="#fff" />
        </g>
        <g className="human-guide-eye-right">
          <ellipse cx="158" cy="118" rx="6" ry="8" fill="#1e293b" />
          <circle cx="160" cy="115" r="2" fill="#fff" />
        </g>

        {/* Smile */}
        <path d="M128 138 Q140 150 152 138" fill="none" stroke="#c47655" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/80 drop-shadow">
        {guide.label}
      </span>
    </div>
  )
}
