import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { chartData } from '../data/content'
import { SectionWrapper } from './SectionWrapper'
import { motion } from 'framer-motion'

const tooltipStyles =
  'rounded border border-white/20 bg-panel-dark/90 px-3 py-2 text-xs text-white shadow-lg shadow-black/30'

export function MarketProof() {
  return (
    <SectionWrapper
      id="market-proof"
      className="flex flex-col gap-6 border border-white/10 bg-panel-dark/95 px-6 py-8 text-white"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Market Proof Points</p>
          <h2 className="mt-2 text-3xl font-semibold">Projected net-fusion output</h2>
        </div>
        <p className="max-w-xl text-sm text-white/70">
          IEA advanced scenario blended with venture-backed pilot announcements, normalized to firm GW capacity.
        </p>
      </div>
      <motion.div
        className="h-72 w-full"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="fusionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.9} />
                <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
            <XAxis dataKey="year" stroke="var(--color-muted)" tickLine={false} axisLine={false} />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className={tooltipStyles}>
                      <p className="font-semibold">{payload[0].payload.year}</p>
                      <p>{payload[0].value} GW firm capacity</p>
                    </div>
                  )
                }
                return null
              }}
            />
            <Area type="monotone" dataKey="gw" stroke="var(--color-accent)" strokeWidth={3} fill="url(#fusionGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </SectionWrapper>
  )
}
