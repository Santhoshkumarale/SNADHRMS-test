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
    <AnimateOnScroll variant="fade-up" className={`mb-14 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-3xl mx-auto leading-relaxed ${light ? 'text-blue-100' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-5 h-1 w-16 rounded-full gradient-brand mx-auto ${centered ? '' : 'mx-0'}`} />
    </AnimateOnScroll>
  )
}
