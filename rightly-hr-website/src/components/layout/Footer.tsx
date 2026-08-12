import { Link } from 'react-router-dom'
import { Mail, Share2, Globe } from 'lucide-react'
import { footerLinks } from '../../data/navigation'
import Logo from '../ui/Logo'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-black text-slate-300 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-slate-700 via-primary-500 to-violet-500" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-5 bg-white rounded-lg px-3 py-2">
              <Logo height={28} />
            </Link>
            <p className="text-slate-400 text-sm mb-3 font-medium">One Platform for Smarter Human Resource Management</p>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-sm">
              Simplify HR operations, empower employees, and make better workforce decisions with a unified HRMS platform.
            </p>
            <div className="flex gap-3">
              {[Mail, Share2, Globe].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600/30 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Product" links={footerLinks.product} />
          <FooterColumn title="HRMS Modules" links={footerLinks.modules} />
          <div>
            <FooterColumn title="Company" links={footerLinks.company} />
            <div className="mt-8">
              <h4 className="text-white font-semibold text-sm mb-3">Legal</h4>
              <ul className="space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm text-slate-400 hover:text-primary-300 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <span>&copy; {new Date().getFullYear()} Rightly HR. All rights reserved.</span>
          <span className="text-slate-600">Built for modern HR teams worldwide</span>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: { label: string; path: string }[] }) {
  return (
    <div>
      <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${title}-${link.path}`}>
            <Link to={link.path} className="text-sm text-slate-400 hover:text-primary-300 transition-colors">{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
