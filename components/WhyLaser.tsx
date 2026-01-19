import Image from "next/image";

const POINTS = [
  { t: "Precizie", d: "Control în zone sensibile, unde este indicat." },
  { t: "Recuperare", d: "Timp de refacere optim, în funcție de procedură." },
  { t: "Confort", d: "Experiență mai ușoară în timpul intervenției." },
  { t: "Protocol", d: "Pași clari, explicați și monitorizați." },
];

export default function WhyLaser() {
  return (
    <section id="laser" className="py-16 md:py-20 bg-ivory">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          {/* Text */}
          <div className="md:col-span-6">
            <div className="lux-kicker">Laser</div>
            <h2
              className="lux-title mt-3"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              De ce laser?
            </h2>
            <p className="mt-4 text-black/65 leading-relaxed">
              Tehnologia laser poate susține controlul în proceduri selectate și
              poate contribui la un confort crescut, în funcție de planul de tratament.
            </p>

            <div className="mt-8 grid gap-3">
              {POINTS.map((p) => (
                <div key={p.t} className="flex gap-3">
                  <div className="mt-1 h-8 w-8 rounded-xl border border-black/10 bg-white flex items-center justify-center text-gold">
                    ✦
                  </div>
                  <div>
                    <div className="font-semibold">{p.t}</div>
                    <div className="text-sm text-black/60 mt-1">{p.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex gap-3 flex-col sm:flex-row">
              <button className="lux-btn-gold w-full sm:w-auto">Programează-te</button>
              <button className="lux-btn-ghost w-full sm:w-auto">Vezi procesul</button>
            </div>
          </div>

          {/* Image */}
          <div className="md:col-span-6">
            <div className="lux-cardW p-2">
              <div className="relative h-[360px] md:h-[440px] overflow-hidden rounded-[1.35rem]">
                <Image
                  src="/dentistry-equipment.jpg"
                  alt="Echipamente dentare moderne pentru tratamente precise"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}