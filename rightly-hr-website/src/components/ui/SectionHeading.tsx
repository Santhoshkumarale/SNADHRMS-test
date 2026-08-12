import AnimateOnScroll from '../animations/AnimateOnScroll'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
  light?: boolean
}

export default function SectionHeading({ title, subtitle, centered = true, className = '', light = false }: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${centered ? 'text-center' : ''} ${className}`}>
      <AnimateOnScroll variant="blur-up">
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h2>
      </AnimateOnScroll>
      {subtitle && (
        <AnimateOnScroll variant="fade-up" delay={120}>
          <p className={`text-lg max-w-3xl mx-auto leading-relaxed ${light ? 'text-blue-100' : 'text-slate-600'}`}>
            {subtitle}
          </p>
        </AnimateOnScroll>
      )}
      <AnimateOnScroll variant="zoom-in" delay={220}>
        <div className={`mt-5 h-1 rounded-full gradient-brand heading-accent-line ${centered ? 'mx-auto' : ''}`} />
      </AnimateOnScroll>
    </div>
  )
}
