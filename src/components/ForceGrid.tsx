import { marketForces } from '../data/content'
import { SectionWrapper } from './SectionWrapper'
import { motion } from 'framer-motion'

export function ForceGrid() {
  return (
    <SectionWrapper
      id="forces"
      className="grid gap-4 border border-white/10 bg-panel-dark/95 p-6 md:grid-cols-2 lg:grid-cols-4"
    >
      {marketForces.map((force, index) => (
        <motion.article
          key={force.title}
          className="border border-white/10 bg-panel-darker/80 p-5 text-white transition hover:-translate-y-1 hover:border-accent/70"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
        >
          <p className="text-xs uppercase tracking-[0.5em] text-indigo-100/80">{force.signal}</p>
          <h3 className="mt-3 text-xl font-semibold">{force.title}</h3>
          <p className="mt-2 text-sm text-white/75">{force.detail}</p>
        </motion.article>
      ))}
    </SectionWrapper>
  )
}
