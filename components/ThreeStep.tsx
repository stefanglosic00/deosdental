import Link from "next/link";
import SectionWave from "./SectionWave";

function StepIcon({ kind }: { kind: "align" | "enhance" | "replace" }) {
  const base = "h-12 w-12";
  if (kind === "align")
    return (
      <svg className={base} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 40c6-14 34-14 40 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <path d="M18 26h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <path d="M20 18h24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    );
  if (kind === "enhance")
    return (
      <svg className={base} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 14v36" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <path d="M20 30h24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <path d="M18 18l28 28" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    );
  return (
    <svg className={base} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 44c0-12 4-18 10-18s10 6 10 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <path d="M26 26c0-10 3-16 6-16s6 6 6 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <path d="M44 20l8-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <path d="M46 12h6v6" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

export default function ThreeStep() {
  return (
    <section className="relative bg-ink text-paper">
      <div className="absolute inset-0 lux-noise opacity-80" />
      <div className="relative lux-container py-5 md:py-20">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
            3 pași. Un rezultat.
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-40 bg-gold/80" />
          <p className="mx-auto mt-5 max-w-2xl text-paper/70">
            Fie că vrei să corectezi, să îmbunătățești sau să înlocuiești, începem cu un plan clar.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              k: "align" as const,
              title: "Aliniază",
              desc: "Ortodonție și aliniatori, pentru un zâmbet echilibrat.",
              bullets: ["aliniatori transparenți", "mușcătură", "spațieri"],
            },
            {
              k: "enhance" as const,
              title: "Îmbunătățește",
              desc: "Albire, bonding, fațete estetică fină, nu exagerată.",
              bullets: ["albire", "bonding", "fațete"],
            },
            {
              k: "replace" as const,
              title: "Înlocuiește",
              desc: "Implanturi și lucrări fixe pentru dinți lipsă sau compromiși.",
              bullets: ["implanturi", "punți", "lucrări fixe"],
            },
          ].map((x) => (
            <div key={x.title} className="lux-card-glow p-7 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/25 bg-black/30 text-gold">
                <StepIcon kind={x.k} />
              </div>
              <div className="mt-6 text-xl font-semibold text-gold2">{x.title}</div>
              <p className="mt-3 text-sm text-paper/70">{x.desc}</p>
              <div className="mt-6 space-y-2 text-sm text-paper/70">
                {x.bullets.map((b) => (
                  <div key={b} className="underline underline-offset-4 decoration-white/20">
                    {b}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/contact" className="lux-btn-gold w-full sm:w-auto text-center">
            Programează consultul
          </Link>
        </div>
      </div>

    </section>
  );
}
