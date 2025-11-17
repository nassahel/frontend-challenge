import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type SectionWrapperProps = {
  id?: string
  className?: string
  children: ReactNode
}

export function SectionWrapper({ id, className = '', children }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  )
}
