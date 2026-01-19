import Link from "next/link";
import SectionWave from "./SectionWave";

const steps = [
  {
    t: "1. Consult & diagnostic",
    d: "Discutăm obiectivele, facem evaluarea și clarificăm ce e necesar vs. opțional.",
  },
  {
    t: "2. Plan digital",
    d: "Stabilim pașii, alternativele și un calendar realist. Primești un plan scris.",
  },
  {
    t: "3. Execuție & monitorizare",
    d: "Tratamente etapizate, control, recomandări clare și follow-up când e nevoie.",
  },
];

export default function HowWeWork() {
  return (
    <section id="cum-lucram" className="relative bg-ink text-paper overflow-hidden">
      <div className="absolute inset-0 lux-noise opacity-[0.85]" />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, rgba(224,192,122,0.14), transparent 55%), radial-gradient(circle at 85% 35%, rgba(224,192,122,0.10), transparent 60%)" }} />

      <div className="relative lux-container py-16 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <p className="lux-kicker">Cum lucrăm</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
            Pași clari. Decizii informate.
          </h2>
          <p className="mt-5 text-paper/70 leading-relaxed">
            Stilul nostru e simplu: explicăm, planificăm, executăm atent. Fără grabă. Fără ambiguități.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.t} className="lux-card-glow p-7">
              <div className="text-gold2 text-xs uppercase tracking-[0.22em]">{s.t}</div>
              <div className="mt-3 text-sm text-paper/75 leading-relaxed">{s.d}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/contact" className="lux-btn-gold w-full sm:w-auto text-center">
            Programează-te
          </Link>
          <a href="#faq" className="lux-btn border border-white/15 bg-white/5 text-paper w-full sm:w-auto text-center">
            Întrebări frecvente
          </a>
        </div>
      </div>

      <SectionWave color="#F7F5F1" />
    </section>
  );
}
