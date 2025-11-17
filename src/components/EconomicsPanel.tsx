import { motion } from 'framer-motion'
import { economics, revenueStreams } from '../data/content'
import { SectionWrapper } from './SectionWrapper'

export function EconomicsPanel() {
  return (
    <SectionWrapper
      id="economics"
      className="space-y-8 border border-white/10 bg-panel-dark/95 px-6 py-8 text-white lg:px-10"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Business Model & Economics</p>
        <h2 className="mt-2 text-3xl font-semibold">How FusionGrid monetizes</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {economics.map((item, index) => (
          <motion.div
            key={item.label}
            className="border border-white/10 bg-panel-darker/80 p-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
          >
            <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/55">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold">{item.value}</p>
            <p className="mt-1 text-sm text-white/75">{item.detail}</p>
          </motion.div>
        ))}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Revenue mix</p>
        <div className="mt-4 space-y-4">
          {revenueStreams.map((stream, index) => (
            <motion.div
              key={stream.label}
              className="space-y-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index, ease: 'easeOut' }}
            >
              <div className="h-10 border border-white/10 bg-white/10">
                <div
                  className="flex h-full items-center justify-end bg-gradient-to-r from-primary-100 to-primary pr-4 text-sm font-semibold text-charcoal shadow-inner shadow-black/20"
                  style={{ width: `${stream.share}%` }}
                >
                  {stream.share}%
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold">{stream.label}</p>
                <p className="text-sm text-white/75">{stream.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
