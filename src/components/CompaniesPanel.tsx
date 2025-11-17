import { motion } from 'framer-motion'
import { keyPlayers } from '../data/content'
import { SectionWrapper } from './SectionWrapper'

type CompaniesPanelProps = {
  image: string
}

export function CompaniesPanel({ image }: CompaniesPanelProps) {
  return (
    <SectionWrapper
      id="companies"
      className="border border-white/10 bg-panel-dark/95 text-white lg:grid lg:grid-cols-[0.8fr_1.2fr]"
    >
      <div className="border-b border-white/10 lg:border-b-0 lg:border-r lg:border-white/10">
        <img src={image} alt="Advanced clean energy control center" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Key Players</p>
        <h2 className="mt-2 text-3xl font-semibold">Companies setting the pace</h2>
        <div className="mt-6 space-y-6">
          {keyPlayers.map((player, index) => (
            <motion.article
              key={player.name}
              className="border border-white/10 p-4 transition hover:-translate-y-1 hover:border-accent/70"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold">{player.name}</h3>
                <span className="text-sm text-white/60">{player.funding}</span>
              </div>
              <p className="mt-2 text-sm italic text-white/75">{player.focus}</p>
              <p className="mt-2 text-sm text-white/80">{player.highlight}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
