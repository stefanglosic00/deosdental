function Icon({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-11 w-11 rounded-2xl border border-black/10 bg-ivory flex items-center justify-center text-gold">
      {children}
    </div>
  );
}

export default function Services() {
  return (
    <section id="servicii" className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="lux-kicker">Servicii</div>
            <h2 className="lux-title mt-3" style={{ fontFamily: "var(--font-serif)" }}>
              Selecție completă, prezentată clar.
            </h2>
            <p className="mt-3 text-black/60 max-w-2xl">
              Proceduri asistate laser, planificare atentă și un flux predictibil.
            </p>
          </div>

          <div className="hidden md:block">
            <button className="lux-btn-ghost">Vezi toate serviciile</button>
          </div>
        </div>

        <div className="lux-divider mt-10" />

        <div className="mt-10 grid md:grid-cols-12 gap-6">
          {/* Card 1 */}
          <div className="md:col-span-4 lux-cardW p-7">
            <Icon>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2v6M12 16v6M2 12h6M16 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M7 7l4 4M17 17l-4-4M17 7l-4 4M7 17l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </Icon>
            <h3 className="mt-5 text-lg font-semibold">Chirurgie dentară cu laser</h3>
            <p className="mt-2 text-sm text-black/60">
              Control și precizie în proceduri selectate, cu confort crescut.
            </p>
          </div>

          {/* Card 2 */}
          <div className="md:col-span-4 lux-cardW p-7">
            <Icon>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M7 20c0-6 2-9 5-9s5 3 5 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M9 11c0-5 1.5-8 3-8s3 3 3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </Icon>
            <h3 className="mt-5 text-lg font-semibold">Implanturi asistate laser</h3>
            <p className="mt-2 text-sm text-black/60">
              Plan clar, pași explicați și monitorizare pentru un rezultat stabil.
            </p>
          </div>

          {/* Featured */}
          <div className="md:col-span-4 rounded-xl3 border border-gold/35 bg-ink text-paper p-7 shadow-softDark">
            <div className="lux-kicker text-paper/60">Highlight</div>
            <h3 className="mt-3 text-xl font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
              Dinți ficși în 24 ore
            </h3>
            <p className="mt-2 text-sm text-paper/70">
              Soluție rapidă, planificată atent, cu focus pe stabilitate și confort.
            </p>
            <div className="mt-6">
              <button className="lux-btn-gold w-full text-center">Cere evaluare</button>
            </div>
          </div>

          {/* small row */}
          <div className="md:col-span-3 lux-cardW p-6">
            <div className="text-sm font-semibold">Smile 360</div>
            <div className="text-sm text-black/60 mt-1">Proces complet, în pași clari.</div>
          </div>
          <div className="md:col-span-3 lux-cardW p-6">
            <div className="text-sm font-semibold">Estetică dentară</div>
            <div className="text-sm text-black/60 mt-1">Fațete · coroane · design de zâmbet.</div>
          </div>
          <div className="md:col-span-3 lux-cardW p-6">
            <div className="text-sm font-semibold">Stomatologie copii</div>
            <div className="text-sm text-black/60 mt-1">Mediu calm, abordare blândă.</div>
          </div>
          <div className="md:col-span-3 lux-cardW p-6">
            <div className="text-sm font-semibold">Consultații</div>
            <div className="text-sm text-black/60 mt-1">Evaluare, plan, opțiuni.</div>
          </div>
        </div>
      </div>
    </section>
  );
}