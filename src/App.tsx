export default function App() {
  return (
    <div className="min-h-screen bg-ink text-paper font-body">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="border-b border-ink-line">
        <div className="mx-auto max-w-content px-4 py-4 flex items-center justify-between">
          <span className="font-display tracking-wide">SOCIETY OF PLAY</span>
          <span className="text-xs text-paper-mute">scaffold v0.1 — audit pending</span>
        </div>
      </header>
      <main id="main">
        <section className="mx-auto max-w-content px-4 py-16 md:py-24">
          <p className="text-xs uppercase tracking-widest text-paper-mute">Hero — node 463-535172</p>
          <h1 className="font-display text-flame leading-none mt-4 text-[25vw] md:text-[18vw] xl:text-[180px]">FEELS REAL</h1>
          <p className="mt-6 max-w-xl text-paper-mute">Playful community site rebuild from the shared Figma design. Full sections arrive after the Prompt 0 Figma audit (tokens, frames, copy deck). See SPEC.md.</p>
        </section>
      </main>
      <footer className="border-t border-ink-line">
        <div className="mx-auto max-w-content px-4 py-6 text-xs text-paper-mute">Implementation by Mostafa Eid — design via shared Figma (see CREDITS.md)</div>
      </footer>
    </div>
  )
}
