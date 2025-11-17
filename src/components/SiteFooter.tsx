export function SiteFooter() {
  return (
    <footer className="border border-white/10 bg-foreground px-6 py-8 text-sm text-white/70 sm:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-indigo-100/70">FusionGrid</p>
          <p className="text-white/90">Private brief by Atlas Soft Power Lab</p>
        </div>
        <p className="text-xs">
          © {new Date().getFullYear()} FusionGrid Intelligence. All rights reserved. Designed for sovereign partners,
          hyperscalers, and strategic investors.
        </p>
      </div>
    </footer>
  )
}
