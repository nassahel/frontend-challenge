import { executionList, sources } from '../data/content'
import { SectionWrapper } from './SectionWrapper'

export function FooterSection() {
  return (
    <SectionWrapper
      id="execution"
      className="grid gap-6 border border-white/10 bg-panel-darker/95 p-6 text-white sm:grid-cols-2 sm:p-10"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Execution priorities</p>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-white/80">
          {executionList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">Sources</p>
        <p className="mt-4 text-sm text-white/80">{sources}</p>
      </div>
    </SectionWrapper>
  )
}
