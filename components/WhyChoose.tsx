import SectionWave from "./SectionWave";

const cards = [
  {
    t: "Grijă reală pentru pacient",
    d: "Nu grăbim etapele. Îți explicăm opțiunile și alegem împreună.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 12.5l4 4 12-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    t: "Tehnologie folosită cu sens",
    d: "Scanare, planificare și lucru la microscop pentru control și predictibilitate.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2v6M12 16v6M2 12h6M16 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 7l4 4M17 17l-4-4M17 7l-4 4M7 17l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    t: "Plan pe etape, fără surprize",
    d: "Primești un plan scris, cu pași și alternative. Știi ce urmează.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function WhyChoose() {
  return (
    <section id="dece" className="relative bg-ink text-paper overflow-hidden">
      {/* subtle particles */}
      <div className="absolute inset-0 opacity-25" style={{
        backgroundImage:
          "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.18) 1px, transparent 2px),radial-gradient(circle at 70% 30%, rgba(255,255,255,0.14) 1px, transparent 2px),radial-gradient(circle at 40% 80%, rgba(255,255,255,0.12) 1px, transparent 2px)",
        backgroundSize: "220px 220px",
      }} />
      <div className="absolute inset-0 lux-noise opacity-70" />

      <div className="relative lux-container py-16 md:py-20">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
            De ce Deos Dental
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-paper/70">
            Un stil de lucru calm, cu standarde înalte. Fără show. Doar rezultate corecte.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.t} className="lux-card-glow p-7">
              <div className="flex items-center gap-3 text-gold">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-black/35">
                  {c.icon}
                </div>
                <div className="text-lg font-semibold text-paper">{c.t}</div>
              </div>
              <p className="mt-4 text-sm text-paper/70 leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
