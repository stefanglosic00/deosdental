import Image from "next/image";
import Link from "next/link";
import SectionWave from "./SectionWave";

export default function AboutSection() {
  return (
    <section id="despre" className="relative bg-paper">
      {/* subtle geometric network */}
      <div className="absolute inset-0 lux-network opacity-[0.45]" />
      <div className="relative lux-container py-5 md:py-20">
        <div className="grid md:grid-cols-12 gap-10 md:items-center">
          <div className="md:col-span-6">
            <div className="lux-kicker text-ink/60">Despre Deos Dental</div>
            <h2
              className="mt-4 lux-title text-ink"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Un standard simplu: tratament corect, comunicare clară.
            </h2>
            <p className="mt-5 lux-subtitle">
              Ne bazăm pe diagnostic complet, planificare și execuție atentă.
              Îți spunem ce e necesar, ce e opțional și cum arată pașii următori.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { t: "Plan personalizat", d: "Explicații clare, pe înțelesul tău." },
                { t: "Tehnologie", d: "Microscop · scanare · plan 3D." },
                { t: "Echipă", d: "Specialiști la fiecare etapă." },
                { t: "Confort", d: "Răbdare și atenție la detalii." },
              ].map((x) => (
                <div key={x.t} className="lux-cardW p-5">
                  <div className="text-sm font-semibold text-ink">{x.t}</div>
                  <div className="mt-2 text-sm text-ink/65">{x.d}</div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href="#tratamente" className="lux-btn-gold w-full sm:w-auto text-center">
                Vezi tratamente
              </Link>
              <Link href="#contact" className="lux-btn-ghost w-full sm:w-auto text-center">
                Cere o evaluare
              </Link>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative">
              {/* Oval image like the reference */}
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-[999px] border border-black/10 bg-white shadow-soft">
                <Image
                  src="/clinic-microscope.jpg"
                  alt="Clinică Deos Dental cu microscop pentru tratamente precise"
                  fill
                  className="object-cover"
                  loading="eager"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
              </div>

            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
