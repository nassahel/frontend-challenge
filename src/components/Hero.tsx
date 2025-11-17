import { motion } from 'framer-motion'
import { heroContent } from '../data/content'

type HeroProps = {
  image: string
}

export function Hero({ image }: HeroProps) {
  return (
    <motion.section
      id="vision"
      className="relative overflow-hidden border border-white/10 bg-gradient-hero px-6 py-10 text-white sm:px-10"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <img
        src={image}
        alt="Advanced fusion facility"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/90 to-transparent" />
      <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-indigo-100/80">{heroContent.eyebrow}</p>
          <motion.h1
            className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            {heroContent.headline}
          </motion.h1>
          <p className="text-lg text-white/85">{heroContent.subheading}</p>
          <div className="flex flex-wrap gap-3">
            {heroContent.badges.map((badge) => (
              <span key={badge} className="rounded-full border border-white/25 px-4 py-1 text-xs uppercase tracking-[0.4em] text-indigo-100">
                {badge}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#execution"
              className="rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-charcoal shadow-soft transition hover:-translate-y-0.5"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {heroContent.ctaPrimary}
            </motion.a>
            <motion.a
              href="#scenarios"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white/80 transition hover:text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {heroContent.ctaSecondary}
            </motion.a>
          </div>
        </div>
        <motion.div
          className="space-y-6 border border-white/10 bg-white/5 p-6 backdrop-blur"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-indigo-100/70">Diplomatic Lead</p>
          <p className="text-3xl font-semibold">Atlas Soft Power Lab</p>
          <p className="text-sm text-white/80">
            Coordinating sovereign partnerships, hyperscaler PPAs, and philanthropic influence to deploy resilient fusion
            baseload.
          </p>
          <div className="grid gap-4">
            {heroContent.metrics.map((metric) => (
              <motion.div
                key={metric.label}
                className="border border-white/10 bg-white/5 p-4"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <p className="text-[0.6rem] uppercase tracking-[0.4em] text-white/60">{metric.label}</p>
                <p className="mt-1 text-2xl font-semibold">{metric.value}</p>
                <p className="text-sm text-white/70">{metric.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
