const faqs = [
  {
    q: "Cât durează o consultație inițială?",
    a: "De obicei 30–45 minute, în funcție de caz. Discutăm obiectivele, facem evaluarea și îți prezentăm pașii următori.",
  },
  {
    q: "Pot face implant dacă am os insuficient?",
    a: "Depinde de situație. Există opțiuni precum adiții osoase sau soluții protetice alternative. Confirmăm doar după investigații.",
  },
  {
    q: "Dinți ficși în 24h, pentru oricine?",
    a: "Nu pentru oricine. Este o opțiune pentru pacienții eligibili, după consult, imagistică și un plan personalizat.",
  },
  {
    q: "Cum știu ce variantă e potrivită pentru mine?",
    a: "În consultație clarificăm obiectivul, bugetul și timpul disponibil, apoi îți prezentăm opțiuni (necesar vs. opțional).",
  },
  {
    q: "Oferiți plan de tratament scris?",
    a: "Da. Primești un plan pe etape, cu recomandări și alternative, ca să poți decide informat.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative bg-paper">
      <div className="absolute inset-0 lux-network opacity-[0.45]" />
      <div className="relative lux-container py-16 md:py-20">
        <div className="text-center">
          <p className="lux-kicker text-ink/60">Întrebări frecvente</p>
          <h2 className="mt-4 lux-title text-ink" style={{ fontFamily: "var(--font-serif)" }}>
            Răspunsuri scurte. Fără ambiguități.
          </h2>
        </div>

        <div className="mt-12 mx-auto max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-black/10 bg-white px-5 py-4 shadow-soft"
            >
              <summary className="cursor-pointer list-none select-none flex items-center justify-between gap-4">
                <span className="text-sm md:text-base font-semibold text-ink">{f.q}</span>
                <span className="text-gold transition-transform group-open:rotate-45">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
              </summary>
              <div className="mt-3 text-sm text-ink/70 leading-relaxed">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
