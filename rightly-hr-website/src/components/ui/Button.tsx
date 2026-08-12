import { Link } from 'react-router-dom'

interface ButtonProps {
  to?: string
  href?: string
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
}

const variants = {
  primary: 'bg-gradient-to-r from-[#1a52c4] via-[#4338ca] to-[#7c3aed] text-white hover:opacity-95 shadow-lg shadow-primary-700/30 hover:-translate-y-0.5',
  secondary: 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:opacity-95 shadow-lg shadow-violet-600/25',
  outline: 'border-2 border-primary-600 text-primary-700 hover:bg-primary-50 bg-white',
  ghost: 'text-primary-700 hover:bg-primary-50',
  white: 'bg-white text-slate-900 hover:bg-slate-50 shadow-lg shadow-black/10 font-bold',
}

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-2.5 text-sm rounded-xl',
  lg: 'px-8 py-3.5 text-base rounded-xl',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  type = 'button',
  onClick,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 ${variants[variant]} ${sizes[size]} ${className}`

  if (to) return <Link to={to} className={classes}>{children}</Link>
  if (href) return <a href={href} className={classes}>{children}</a>
  return <button type={type} className={classes} onClick={onClick}>{children}</button>
}
