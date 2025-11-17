import { motion } from 'framer-motion'
import { navLinks } from '../data/content'

export function Navbar() {
  return (
    <motion.nav
      className="sticky top-6 z-50 flex items-center justify-between border border-white/10 bg-gradient-to-r from-foreground/95 via-panel-dark/95 to-panel-darker/95 px-6 py-4 text-sm shadow-strong backdrop-blur-2xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <a href="#vision" className="flex items-center gap-3 text-white">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-secondary text-sm font-bold text-charcoal shadow-soft">
          FG
        </span>
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-indigo-100/80">FusionGrid</p>
          <p className="text-base font-semibold text-white">Intelligence</p>
        </div>
      </a>
      <div className="flex flex-wrap items-center gap-3">
        <ul className="flex flex-wrap items-center justify-end gap-2 lg:gap-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group inline-flex items-center rounded-full border border-transparent px-3 py-1.5 font-semibold text-white/70 transition hover:border-accent/70 hover:text-white"
              >
                <span className="relative">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-accent to-highlight transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <motion.a
          href="#execution"
          className="hidden rounded-full border border-white/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-white transition hover:border-accent/80 hover:text-accent lg:inline-flex"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Engage
        </motion.a>
      </div>
    </motion.nav>
  )
}
