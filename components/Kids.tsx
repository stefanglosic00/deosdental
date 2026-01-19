import Image from "next/image";

export default function Kids() {
  return (
    <section id="copii" className="py-16 md:py-20 bg-ivory text-ink relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 relative z-10">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "var(--font-serif)" }}>
            Stomatologie pentru copii
          </h2>
          <p className="mt-3 text-ink/70 max-w-2xl mx-auto">
            O primă vizită liniștită, cu abordare blândă.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="rounded-3xl overflow-hidden shadow-soft h-[360px]">
            <Image
              src="/dentistry-equipment.jpg"
              alt="Cabinet stomatologic pentru copii cu echipamente moderne"
              width={1600}
              height={1100}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="rounded-3xl border border-black/10 bg-white shadow-soft p-6 h-[360px] flex flex-col">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-black/10 bg-black/5 px-3 py-1.5">Mediu prietenos</span>
              <span className="rounded-full border border-black/10 bg-black/5 px-3 py-1.5">Răbdare & calm</span>
              <span className="rounded-full border border-black/10 bg-black/5 px-3 py-1.5">Pași clari</span>
            </div>

            <div className="mt-5 font-semibold">Ce include</div>
            <ul className="mt-3 space-y-2 text-sm text-ink/80">
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold"></span>Prima vizită: acomodare + evaluare blândă.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold"></span>Prevenție completă: igienizare, fluorizare, sigilări.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold"></span>Tratamente pentru carii, realizate cu răbdare și grijă.</li>
            </ul>

            <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-3">
              <button className="lux-btn-gold w-full sm:w-auto">Programează copilul</button>
              <button className="lux-btn-ghost w-full sm:w-auto">Vezi detalii</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}