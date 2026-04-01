import { motion } from "framer-motion";

export function AppShell({ sections, activeSection, onChange, children }) {
  return (
    <div className="min-h-screen bg-ink text-parchment">
      <div className="mx-auto max-w-[1500px] px-4 pb-10 pt-5 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-30 mb-8">
          <div className="rounded-[2rem] border border-white/10 bg-[#211d1a]/90 px-4 py-4 shadow-soft backdrop-blur-md">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
              <div className="grid gap-3 md:grid-cols-[auto_1fr] md:items-end md:gap-6">
                <div className="border-l border-gold/40 pl-4">
                  <p className="text-[10px] uppercase tracking-[0.42em] text-parchment/45">Kyoto Spring File</p>
                  <p className="mt-2 font-display text-[1.75rem] font-bold leading-none text-parchment">Travel Planner</p>
                </div>
                <div className="flex flex-wrap gap-5 text-sm text-parchment/60">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-parchment/35">Edition</p>
                    <p className="mt-1 font-semibold text-parchment">April 2026</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-parchment/35">Focus</p>
                    <p className="mt-1 font-semibold text-parchment">Slow city itinerary</p>
                  </div>
                </div>
              </div>

              <nav className="overflow-x-auto">
                <div className="flex min-w-max items-center gap-6 border-b border-white/10 px-2 pb-1">
                  {sections.map((section) => {
                    const active = section.id === activeSection;
                    return (
                      <button
                        key={section.id}
                        onClick={() => onChange(section.id)}
                        className={`relative pb-3 text-sm font-semibold uppercase tracking-[0.18em] transition ${
                          active ? "text-parchment" : "text-parchment/45 hover:text-parchment/80"
                        }`}
                      >
                        <span>{section.label}</span>
                        {active && (
                          <motion.span
                            layoutId="nav-line"
                            className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-clay via-gold to-sage"
                            transition={{ type: "spring", stiffness: 340, damping: 32 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </nav>
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
