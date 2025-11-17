import { motion } from 'framer-motion'
import { timeline } from '../data/content'
import { SectionWrapper } from './SectionWrapper'

type TimelineSectionProps = {
  image: string
}

export function TimelineSection({ image }: TimelineSectionProps) {
  return (
    <SectionWrapper id="timeline" className="border border-white/10 bg-panel-dark/95 p-6 sm:p-10 text-white">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="border border-white/10">
          <img src={image} alt="Global diplomacy session" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Long-term potential</p>
          <h2 className="mt-2 text-3xl font-semibold">Fusion milestones through 2035</h2>
          <ol className="mt-6 space-y-5">
            {timeline.map((item, index) => (
              <motion.li
                key={item.year}
                className="border-b border-white/10 pb-4 last:border-0 last:pb-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              >
                <div className="text-2xl font-semibold text-indigo-200">{item.year}</div>
                <p className="text-lg font-semibold">{item.event}</p>
                <p className="text-sm text-white/75">{item.detail}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </SectionWrapper>
  )
}
