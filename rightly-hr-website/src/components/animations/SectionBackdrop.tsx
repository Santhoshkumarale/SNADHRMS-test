interface SectionBackdropProps {
  variant?: 'cool' | 'warm' | 'violet'
}

export default function SectionBackdrop({ variant = 'cool' }: SectionBackdropProps) {
  const orbA =
    variant === 'warm'
      ? 'bg-gradient-to-br from-amber-300/25 to-orange-400/15'
      : variant === 'violet'
        ? 'bg-gradient-to-br from-violet-400/25 to-fuchsia-400/15'
        : 'bg-gradient-to-br from-blue-400/25 to-cyan-400/15'
  const orbB =
    variant === 'warm'
      ? 'bg-gradient-to-br from-rose-300/20 to-pink-400/10'
      : variant === 'violet'
        ? 'bg-gradient-to-br from-indigo-400/20 to-purple-400/10'
        : 'bg-gradient-to-br from-violet-400/20 to-indigo-400/10'

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 dot-grid opacity-25" />
      <div className={`section-orb section-orb-a ${orbA}`} />
      <div className={`section-orb section-orb-b ${orbB}`} />
    </div>
  )
}
