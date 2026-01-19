import SectionWave from "./SectionWave";

const reviews = [
  {
    name: "Andrei M.",
    place: "București",
    text:
      "Am venit pentru implanturi și am plecat cu un plan clar și multă liniște. Totul a fost explicat pe înțeles și fără grabă.",
  },
  {
    name: "Irina D.",
    place: "Cluj-Napoca",
    text:
      "Foarte atent la detalii. Îmi place că nu încearcă să vândă, ci să facă lucrurile corect. Recomand.",
  },
  {
    name: "Mihai R.",
    place: "București",
    text:
      "Consultația a fost super clară, iar tratamentul a decurs mult mai ușor decât mă așteptam. Profesional, curat, calm.",
  },
];

function Stars() {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-white">
          <path d="M12 3l3 6 6 1-4.5 4.4 1.2 6.3L12 18l-5.7 2.7 1.2-6.3L3 10l6-1 3-6Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="recenzii" className="relative bg-paper">
      <div className="absolute inset-0 lux-network opacity-[0.45]" />
      <div className="relative lux-container py-16 md:py-20">
        <div className="text-center">
          <p className="lux-kicker text-ink/60">Recenzii</p>
          <h2 className="mt-4 lux-title text-ink" style={{ fontFamily: "var(--font-serif)" }}>
            Zâmbete reale. Mesaje reale.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-ink/60">
            Câteva fragmente care descriu cel mai bine experiența: calm, claritate, atenție la detalii.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-xl3 overflow-hidden shadow-soft border border-black/10 bg-white">
              <div className="flex items-start justify-between gap-4 bg-gold px-5 py-4">
                <div>
                  <div className="text-sm font-semibold text-ink">{r.name}</div>
                  <div className="text-xs text-ink/70">{r.place}</div>
                  <div className="mt-2"><Stars /></div>
                </div>
                <div className="h-10 w-10 rounded-full bg-ink/85 flex items-center justify-center text-paper">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 17a4 4 0 0 1 0-8h2v8H7Zm10 0a4 4 0 0 1 0-8h2v8h-2Z" fill="currentColor" opacity="0.9"/>
                  </svg>
                </div>
              </div>

              <div className="bg-gray-950 px-5 py-5 text-sm text-paper leading-relaxed">
                {r.text}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
