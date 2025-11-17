import fusionLab from './assets/fusion-lab.jpg'
import hypergridImg from './assets/hypergrid.jpg'
import diplomacyImg from './assets/diplomacy.jpg'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { InsightGrid } from './components/InsightGrid'
import { ScenarioPanel } from './components/ScenarioPanel'
import { MarketProof } from './components/MarketProof'
import { CompaniesPanel } from './components/CompaniesPanel'
import { EconomicsPanel } from './components/EconomicsPanel'
import { ForceGrid } from './components/ForceGrid'
import { TimelineSection } from './components/TimelineSection'
import { FooterSection } from './components/FooterSection'
import { SiteFooter } from './components/SiteFooter'

function App() {
  return (
    <div className="min-h-screen bg-charcoal px-4 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[110rem] flex-col gap-8">
        <Navbar />
        <Hero image={fusionLab} />
        <InsightGrid />
        <ScenarioPanel />
        <MarketProof />
        <CompaniesPanel image={hypergridImg} />
        <EconomicsPanel />
        <ForceGrid />
        <TimelineSection image={diplomacyImg} />
        <FooterSection />
        <SiteFooter />
      </div>
    </div>
  )
}

export default App
