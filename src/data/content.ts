export type Player = {
  name: string
  focus: string
  funding: string
  highlight: string
}

export const navLinks = [
  { label: 'Vision', href: '#vision' },
  { label: 'Signals', href: '#signals' },
  { label: 'Scenarios', href: '#scenarios' },
  { label: 'Market Proof', href: '#market-proof' },
  { label: 'Companies', href: '#companies' },
  { label: 'Economics', href: '#economics' },
  { label: 'Forces', href: '#forces' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Execution', href: '#execution' }
]

export const heroContent = {
  eyebrow: 'Global Venture Dashboard',
  headline: 'FusionGrid Intelligence for the Compute Age',
  subheading:
    'A sovereign-ready fusion platform aligning private diplomacy, hyperscale compute demand, and resilient energy infrastructure.',
  ctaPrimary: 'Download Briefing Deck',
  ctaSecondary: 'Schedule Strategy Call',
  badges: ['Diplomacy', 'Deeptech', 'Energy Independence'],
  metrics: [
    { label: 'Capital committed', value: '$6.2B', detail: 'Fusion venture + strategic capital since 2021.' },
    { label: 'Grid need', value: '24/7 AI Baseload', detail: 'Hyperscale demand tripling inside five years.' },
    { label: 'Policy window', value: '2025 – 2028', detail: 'Fast-track licensing across US, UK, Japan.' }
  ]
}

export const overviewStats = [
  {
    label: 'Total addressable market',
    value: '$1.1T',
    detail: 'Firm zero-carbon electricity by 2040 (IEA NZE + BNEF hyperscale overlay).'
  },
  {
    label: 'Capital committed',
    value: '$6.2B',
    detail: 'Venture & strategic capital into fusion since 2021 (Fusion Industry Association).'
  },
  {
    label: 'Grid pain point',
    value: '24/7 AI compute',
    detail: 'Data centers tripling demand; modular fusion microgrids close resiliency gaps.'
  },
  {
    label: 'Policy window',
    value: '2025–2028',
    detail: 'US, UK, and Japan deploy accelerated licensing frameworks for non-tokamak fusion.'
  }
]

export const chartData = [
  { year: '2025', gw: 1 },
  { year: '2027', gw: 3 },
  { year: '2029', gw: 9 },
  { year: '2031', gw: 18 },
  { year: '2033', gw: 34 },
  { year: '2035', gw: 55 }
]

export const scenarioOptions = {
  Baseline: {
    capacity: '35 GW by 2040',
    penetration: '2% of global electricity',
    cost: '$70/MWh firm LCOE',
    narrative: 'Utilities adopt once reliability is proven; capex financed through green bonds and export credit.',
    risk: 'Licensing pace and limited HTS magnet supply',
    priority: 'Secure component exclusivity and partner with incumbent EPC firms.'
  },
  Accelerated: {
    capacity: '80 GW by 2040',
    penetration: '5% of global electricity',
    cost: '$45/MWh by 2036',
    narrative: 'Modular fusion skids power AI campuses and sovereign defense sites with AI-managed microgrids.',
    risk: 'Advanced fuels and helium-3 logistics complexity',
    priority: 'Invest upstream in fuel recycling and automated module factories.'
  },
  Resilient: {
    capacity: '50 GW of islandable grids',
    penetration: 'Critical cities + data clusters',
    cost: '$60/MWh including resilience premiums',
    narrative: 'Policy incentives reward firm baseload that can black-start entire regions post climate shocks.',
    risk: 'Community acceptance + workforce scaling',
    priority: 'Deploy philanthropy-backed diplomacy playbooks and elite technical academies.'
  }
}

export const keyPlayers: Player[] = [
  {
    name: 'Helion Energy',
    focus: 'Magneto-inertial fusion using pulsed plasma injectors with closed-fuel cycle.',
    funding: '$2.2B Series E led by Sam Altman',
    highlight: '50 MW offtake with Microsoft for 2028 delivery anchored by Polaris platform.'
  },
  {
    name: 'Commonwealth Fusion Systems',
    focus: 'HTS tokamak program (SPARC/ARC) engineered around compact, demountable magnets.',
    funding: '$2B+ from MIT, Breakthrough Energy, Temasek',
    highlight: 'Targets 90 MW pilot plant with Q>2 by 2026 leveraging proprietary REBCO stacks.'
  },
  {
    name: 'TAE Technologies',
    focus: 'Field-reversed configuration with hydrogen-boron fuel and ML-driven plasma control.',
    funding: '$1.2B with Google & Goldman Sachs participation',
    highlight: '80M°C plasma pulses stabilized via reinforcement learning controllers.'
  },
  {
    name: 'First Light Fusion',
    focus: 'Projectile-driven inertial fusion compatible with existing steam turbine infrastructure.',
    funding: '$200M backed by IP Group & UK Infrastructure Bank',
    highlight: 'Radically simpler target manufacturing and reduced tritium supply dependence.'
  }
]

export const economics = [
  {
    label: 'Capital intensity',
    value: '$1.4B / GW',
    detail: 'HTS magnets & cryogenics are 52% of build cost; automation compresses the slope.'
  },
  {
    label: 'Gross margin',
    value: '38% by 2032',
    detail: '100 MW modules contracted at $65/MWh versus $40/MWh opex inclusive of fuel recycling.'
  },
  {
    label: 'Payback period',
    value: '7.5 years',
    detail: 'Assumes 95% uptime with ML maintenance and IRA production tax credits.'
  }
]

export const revenueStreams = [
  {
    label: 'Power purchase agreements',
    share: 55,
    description: 'Long-term, inflation-linked PPAs for hyperscalers and sovereign campuses.'
  },
  {
    label: 'Microgrid kits',
    share: 25,
    description: 'Modular 30 MW reactors bundled with AI orchestration software and uptime guarantees.'
  },
  {
    label: 'Licensing & tech transfer',
    share: 12,
    description: 'HTS magnet stacks and plasma control IP licensed to regional utilities.'
  },
  {
    label: 'Grid services',
    share: 8,
    description: 'Black-start retainers, frequency regulation, and resilience premiums.'
  }
]

export const marketForces = [
  {
    title: 'Compute-driven demand spike',
    signal: '+38% CAGR in AI power draw',
    detail: 'Nvidia, AWS, and U.S. DoD each plan multi-gigawatt campuses requiring clean firm power.'
  },
  {
    title: 'Energy security realignment',
    signal: '32 countries launch fusion diplomacy tracks',
    detail: 'Sovereign funds across the Gulf, UK, and Japan co-invest to decarbonize baseload.'
  },
  {
    title: 'Capital abundance',
    signal: '$120B climate dry powder',
    detail: 'Project finance players compete for green baseload; fusion PPAs earn resilience premium.'
  },
  {
    title: 'Long-term potential',
    signal: '$4T value creation through 2050',
    detail: 'Fusion unlocks desalination, hydrogen, and lunar industry once costs drop below $40/MWh.'
  }
]

export const timeline = [
  {
    year: '2025',
    event: 'Regulatory fast track',
    detail: 'US NRC Part 53 + UK FSO provide clarity for pilot plants; Canada harmonizes export controls.'
  },
  {
    year: '2027',
    event: 'Commercial PPAs',
    detail: 'Helion-Microsoft 50 MW Tacoma plant energizes data center with guaranteed uptime.'
  },
  {
    year: '2030',
    event: 'Global module factories',
    detail: 'Automated HTS magnet lines in Korea and Texas cut build costs by 25%.'
  },
  {
    year: '2034',
    event: 'Fusion-as-infrastructure',
    detail: 'Sovereign funds package fusion microgrids with satellite broadband for frontier markets.'
  }
]

export const executionList = [
  'Co-create sovereign partnerships with UAE, UK, and Japan for first-of-a-kind plants.',
  'Stand up an HTS magnet gigafactory with integrated recycling to de-risk supply.',
  'Launch philanthropy-backed community labs to build public trust and workforce.'
]

export const sources =
  'IEA Net Zero 2024, BNEF, Fusion Industry Association, company filings, Atlas Soft Power analysis.'
