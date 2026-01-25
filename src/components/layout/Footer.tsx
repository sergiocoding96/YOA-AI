import { motion } from 'framer-motion'
import { Shield, ExternalLink } from 'lucide-react'
import { YOALogo } from './Header'
import { footerContent } from '@/data/content'

interface FooterProps {
  className?: string
}

export function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`relative py-12 px-4 md:px-6 border-t border-white/[0.05] ${className}`}>
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          {/* YOA Logo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <YOALogo className="h-10 w-auto" />
          </motion.div>

          {/* Claims Knowledge Assistant Badge */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Shield className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
            <span className="text-lg font-bold">
              <span className="text-gradient">Claims Knowledge</span>{' '}
              <span className="text-white">Assistant</span>
            </span>
          </motion.div>

          {/* Pedicel Branding */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
              Built by
            </span>
            <a
              href="https://pedicelmarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-medium hover:text-[var(--yoa-bright-green)] transition-colors flex items-center gap-1"
            >
              {footerContent.pedicel}
              <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/[0.05] mb-6" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <motion.p
            style={{ color: 'var(--yoa-cool-gray)' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            {footerContent.copyright}
          </motion.p>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <span style={{ color: 'var(--yoa-cool-gray)' }}>{footerContent.tagline}</span>
            <span
              className="hidden md:inline-block w-1 h-1 rounded-full"
              style={{ backgroundColor: 'var(--yoa-bright-green)' }}
            />
            <span style={{ color: 'var(--yoa-cool-gray)' }}>
              Nigeria&apos;s First ISO 9001:2015 Certified Insurance Broker
            </span>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
