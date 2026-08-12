import type { LucideIcon } from 'lucide-react'
import { BarChart3, MessageSquare, Search, Settings2, FileBarChart, Zap } from 'lucide-react'

export interface AICapability {
  title: string
  description: string
  icon: LucideIcon
  iconBg: string
  glow: string
  bar: string
  ring: string
}

export const aiCapabilityCards: AICapability[] = [
  {
    title: 'Predict',
    description: 'Identify attrition risk and hiring needs before they happen.',
    icon: BarChart3,
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600',
    glow: 'shadow-[0_0_24px_rgba(139,92,246,0.45)]',
    bar: 'bg-gradient-to-r from-violet-500 to-purple-400',
    ring: 'border-violet-400/40',
  },
  {
    title: 'Recommend',
    description: 'Get smart suggestions for actions that drive impact.',
    icon: MessageSquare,
    iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-500',
    glow: 'shadow-[0_0_24px_rgba(59,130,246,0.45)]',
    bar: 'bg-gradient-to-r from-blue-500 to-cyan-400',
    ring: 'border-blue-400/40',
  },
  {
    title: 'Ask Anything',
    description: 'Ask questions in natural language and get instant answers.',
    icon: Search,
    iconBg: 'bg-gradient-to-br from-fuchsia-500 to-pink-500',
    glow: 'shadow-[0_0_24px_rgba(217,70,239,0.45)]',
    bar: 'bg-gradient-to-r from-fuchsia-500 to-pink-400',
    ring: 'border-fuchsia-400/40',
  },
  {
    title: 'Automate',
    description: 'Automate repetitive tasks and workflows with AI.',
    icon: Settings2,
    iconBg: 'bg-gradient-to-br from-cyan-500 to-teal-500',
    glow: 'shadow-[0_0_24px_rgba(6,182,212,0.45)]',
    bar: 'bg-gradient-to-r from-cyan-500 to-teal-400',
    ring: 'border-cyan-400/40',
  },
  {
    title: 'Analyze',
    description: 'Turn HR data into real-time insights and trends.',
    icon: FileBarChart,
    iconBg: 'bg-gradient-to-br from-rose-500 to-pink-500',
    glow: 'shadow-[0_0_24px_rgba(244,63,94,0.45)]',
    bar: 'bg-gradient-to-r from-rose-500 to-pink-400',
    ring: 'border-rose-400/40',
  },
  {
    title: 'Act',
    description: 'Make confident, data-driven decisions faster.',
    icon: Zap,
    iconBg: 'bg-gradient-to-br from-blue-600 to-violet-600',
    glow: 'shadow-[0_0_24px_rgba(37,99,235,0.45)]',
    bar: 'bg-gradient-to-r from-blue-500 to-violet-400',
    ring: 'border-blue-400/40',
  },
]
