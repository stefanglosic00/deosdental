import Link from "next/link";
import SectionWave from "./SectionWave";

export default function HeroPremium() {
  return (
    <section className="relative min-h-[92vh] md:min-h-[95vh] overflow-hidden bg-ink">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/dental-clinic-video.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/85" />
      <div className="absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full blur-3xl bg-gold/15" />
      <div className="absolute -bottom-28 -left-24 h-[560px] w-[560px] rounded-full blur-3xl bg-gold/10" />

      <div className="relative z-10 lux-container pt-32 md:pt-36 pb-24 md:pb-28">
        <p className="lux-kicker">Deos Dental</p>

        <h1
          className="mt-4 text-paper text-4xl sm:text-5xl md:text-7xl leading-[1.02] font-semibold"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Zâmbește diferit,
          <span className="block">fii deosebit!</span>
        </h1>

        <p className="mt-6 max-w-2xl text-paper/75 text-base md:text-lg leading-relaxed">
          Plan digital, pași clari și o echipă care îți explică totul pe înțeles.
          Fără grabă. Fără promisiuni goale.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link href="/contact" className="lux-btn-gold w-full sm:w-auto text-center">
            Programează-te
          </Link>
          <a
            href="#tratamente"
            className="lux-btn border border-white/15 bg-white/5 text-paper w-full sm:w-auto text-center"
          >
            Vezi tratamentele
          </a>
        </div>

        {/* Trust row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { t: "Planificare 3D", s: "Evaluare și opțiuni" },
            { t: "Chirurgie ghidată", s: "Execuție precisă" },
            { t: "Estetică dentară", s: "Aspect natural" },
            { t: "Îngrijire post-operatorie", s: "Monitorizare" },
          ].map((x) => (
            <div
              key={x.t}
              className="rounded-2xl border border-white/10 bg-black/25 backdrop-blur-md px-4 py-4"
            >
              <div className="text-sm font-semibold text-paper">{x.t}</div>
              <div className="mt-1 text-xs text-paper/65">{x.s}</div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
