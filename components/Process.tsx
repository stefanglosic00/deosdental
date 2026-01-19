const steps = [
  { n: "01", t: "Consultație", s: "Evaluare atentă și recomandări." },
  { n: "02", t: "Plan", s: "Opțiuni clare, explicate simplu." },
  { n: "03", t: "Tratament", s: "Intervenție precisă, în ritm controlat." },
  { n: "04", t: "Monitorizare", s: "Urmărire și ajustări când e nevoie." }
];

export default function Process() {
  return (
    <section id="proces" className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "var(--font-serif)" }}>
            Proces clar, în pași definiți
          </h2>
          <p className="mt-3 text-ink/65 max-w-2xl mx-auto">
            Totul e gândit să fie predictibil și ușor de urmărit.
          </p>
        </div>

        <div className="mt-10 bg-ivory shadow-soft rounded-xl3 border border-paper/40 ring-1 ring-gold/20 p-6 md:p-8">
          <div className="hidden md:block">
            <div className="h-px w-full bg-white/10 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-4 gap-4">
            {steps.map((x) => (
              <div key={x.n} className="rounded-2xl bg-white shadow-soft border border-paper/20 p-5">
                <div className="flex items-center justify-start">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gold text-white font-semibold text-sm">{x.n}</div>
                </div>
                <div className="mt-3 text-base font-semibold text-ink">{x.t}</div>
                <div className="mt-2 text-sm text-ink/65">{x.s}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button className="lux-btn-gold">Solicită detalii</button>
          </div>
        </div>
      </div>
    </section>
  );
}