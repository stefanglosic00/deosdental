import Image from "next/image";

export default function Teeth24() {
  return (
    <section id="dinti24" className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2
            className="text-3xl md:text-4xl text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Dinți ficși în 24 ore
          </h2>
          <p className="mt-3 text-ink max-w-2xl mx-auto">
            Implanturi dentare cu protocol asistat laser.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-stretch">
          {/* Card 1: Image */}
          <div className="relative h-[340px] md:h-full min-h-[360px] w-full overflow-hidden rounded-[1.35rem]">
            <Image
              src="/optimized_cropped-view-of-dental-jaw-model-in-hands-of-stoma-2026-01-06-00-36-35-utc.jpg"
              alt="Model dentar pentru planificare"
              fill
              className="object-cover"
              priority={false}
            />


            {/* Subtle vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          </div>

          {/* Card 2: Text */}
          <div className="bg-ink shadow-soft rounded-xl3 border border-paper/20">
            <div className="p-8 md:p-10 h-full flex flex-col">
              <div>

                <h3 className="mt-4 text-2xl md:text-3xl font-semibold text-white">
                  Dinți ficși în 24 ore
                </h3>

                <p className="mt-3 text-white/75 leading-relaxed">
                  Pentru pacienții eligibili, se poate realiza o lucrare fixă
                  provizorie în aceeași zi cu inserarea implanturilor. Tehnologia
                  laser poate fi utilizată în anumite etape pentru control și
                  confort, iar la final poate fi recomandată biostimularea cu
                  laser, în funcție de planul de tratament.
                </p>

                <p className="mt-5 text-xs text-white/65">
                  Disponibil pentru pacienții eligibili, după consult și investigații.
                </p>
              </div>

              {/* Aesthetic action row */}
              <div className="mt-auto pt-7 flex flex-col sm:flex-row gap-3">
                <button className="lux-btn-gold w-full sm:w-auto">
                  Cere evaluare
                </button>
                <button className="lux-btn-ghost w-full sm:w-auto">
                  Vezi pașii
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Optional: small separator for section rhythm */}
        <div className="mt-10 mx-auto h-px w-24 bg-gold/50" />
      </div>
    </section>
  );
}