import { publicUrl } from '../../utils/publicUrl'

interface LogoProps {
  className?: string
  height?: number
}

export default function Logo({ className = '', height = 36 }: LogoProps) {
  return (
    <img
      src={publicUrl('/logo/rightlyhr-logo.png')}
      alt="Rightly HR"
      height={height}
      className={`h-auto w-auto object-contain ${className}`}
      style={{ height }}
    />
  )
}
