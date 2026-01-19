import Link from "next/link";
import SectionWave from "./SectionWave";

const groups: Array<{ title: string; desc: string; items: string[] }> = [
  {
    title: "Implantologie",
    desc: "Înlocuim dinții lipsă cu soluții stabile, planificate digital.",
    items: [
      "Consultație & plan 3D",
      "Chirurgie ghidată",
      "Coroane pe implant",
      "Control și mentenanță",
    ],
  },
  {
    title: "Dinți ficși în 24h",
    desc: "Pentru cazuri eligibile o arcadă fixă provizorie, apoi etapizarea corectă.",
    items: [
      "Evaluare eligibilitate",
      "Plan pe etape",
      "Lucrare provizorie",
      "Lucrare finală",
    ],
  },
  {
    title: "Estetică dentară",
    desc: "Albire, fațete, reconstrucții cu rezultat natural, nu artificial.",
    items: ["Albire profesională", "Fațete", "Bonding", "Ghid de culoare"],
  },
  {
    title: "Protetică",
    desc: "Refacem funcția și estetica: coroane, punți, proteze moderne.",
    items: ["Coroane ceramice", "Punte", "Proteze", "Reparații/ajustări"],
  },
  {
    title: "Endodonție",
    desc: "Tratament de canal cu atenție la detalii și control radiologic.",
    items: ["Diagnostic", "Tratament canal", "Retratament", "Reconstrucție"],
  },
  {
    title: "Profilaxie",
    desc: "Curățare profesională și prevenție pentru sănătate pe termen lung.",
    items: ["Detartraj", "Airflow", "Periaj profesional", "Plan de igienă"],
  },
  {
    title: "Parodontologie",
    desc: "Tratăm gingiile și țesuturile de suport ale dinților.",
    items: ["Evaluare parodontală", "Terapie", "Întreținere", "Reevaluări"],
  },
  {
    title: "Stomatologie copii",
    desc: "Abordare calmă, pași mici, fără grabă. Explicăm pe înțeles.",
    items: ["Consultație", "Profilaxie", "Sigilări", "Tratament carii"],
  },
  {
    title: "Urgențe",
    desc: "Durere, infecții, fracturi găsim soluția rapid și corect.",
    items: ["Evaluare", "Calmare durere", "Tratament", "Plan ulterior"],
  },
];

export default function TreatmentsGrid() {
  return (
    <section className="bg-paper">
      <div className="lux-container py-16 md:py-20">
        <div className="max-w-3xl">
          <p className="lux-kicker text-ink/60">Tratamente</p>
          <h2 className="mt-4 lux-title text-ink" style={{ fontFamily: "var(--font-serif)" }}>
            Tot ce contează, într-un plan clar.
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            Nu vindem „pachete”. Recomandăm ce e necesar, apoi alegem împreună opțiunile.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title} className="lux-cardW p-6">
              <div className="text-sm font-semibold text-ink">{g.title}</div>
              <p className="mt-2 text-sm text-ink/65 leading-relaxed">{g.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink/75">
                {g.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link href="/contact" className="lux-btn-gold w-full sm:w-auto text-center">
            Programează-te
          </Link>
          <a href="#cum-lucram" className="lux-btn-ghost w-full sm:w-auto text-center">
            Cum lucrăm
          </a>
        </div>
      </div>

      <SectionWave flip color="#0B0B0D" />
    </section>
  );
}
