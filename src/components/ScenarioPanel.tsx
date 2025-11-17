import { useState } from 'react'
import { motion } from 'framer-motion'
import { scenarioOptions } from '../data/content'
import { SectionWrapper } from './SectionWrapper'

const scenarioNames = Object.keys(scenarioOptions) as (keyof typeof scenarioOptions)[]

export function ScenarioPanel() {
  const [activeScenario, setActiveScenario] = useState<(typeof scenarioNames)[number]>('Accelerated')
  const active = scenarioOptions[activeScenario]

  return (
    <SectionWrapper
      id="scenarios"
      className="space-y-6 border border-white/10 bg-gradient-to-br from-panel-dark/95 to-panel-darker/95 p-6 sm:p-10"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Scenario Lab</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Where fusion scales first</h2>
        <p className="mt-2 text-sm text-white/75">
          Toggle scenarios to stress-test deployment volume, cost, and diplomatic focus areas.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        {scenarioNames.map((name) => (
          <motion.button
            key={name}
            onClick={() => setActiveScenario(name)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              name === activeScenario ? 'border-accent bg-accent text-charcoal' : 'border-white/25 text-white/80'
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {name}
          </motion.button>
        ))}
      </div>
      <motion.div
        className="grid gap-6 border border-white/5 bg-panel-darker/70 p-6 sm:grid-cols-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/55">Capacity</p>
          <p className="mt-2 text-2xl font-semibold text-white">{active.capacity}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/55">Electricity Share</p>
          <p className="mt-2 text-2xl font-semibold text-white">{active.penetration}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/55">Firm Cost</p>
          <p className="mt-2 text-2xl font-semibold text-white">{active.cost}</p>
        </div>
        <div className="space-y-3 text-sm text-white/75 sm:col-span-2">
          <p>
            <span className="font-semibold text-white">Narrative:</span> {active.narrative}
          </p>
          <p>
            <span className="font-semibold text-white">Risk:</span> {active.risk}
          </p>
          <p>
            <span className="font-semibold text-white">Priority:</span> {active.priority}
          </p>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
