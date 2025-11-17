import { overviewStats } from '../data/content'
import { SectionWrapper } from './SectionWrapper'

export function InsightGrid() {
  return (
    <SectionWrapper
      id="signals"
      className="grid gap-4 border border-white/10 bg-panel-dark/90 p-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {overviewStats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col gap-2 border border-white/5 bg-panel-darker/80 p-4 text-white transition hover:border-white/30"
        >
          <p className="text-[0.6rem] uppercase tracking-[0.4em] text-white/55">{stat.label}</p>
          <p className="text-3xl font-semibold">{stat.value}</p>
          <p className="text-sm text-white/75">{stat.detail}</p>
        </div>
      ))}
    </SectionWrapper>
  )
}
