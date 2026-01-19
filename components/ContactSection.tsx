import Link from "next/link";

const PHONE = "0310 051 152";
const WHATSAPP = "Strada Speranței 20, Bucureșt";
const EMAIL = "contact@deosdental.ro";

export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-paper">
      <div className="absolute inset-0 lux-network opacity-[0.45]" />
      <div className="relative lux-container py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-8 md:items-start">
          <div className="md:col-span-5">
            <p className="lux-kicker text-ink/60">Contact</p>
            <h2 className="mt-4 lux-title text-ink" style={{ fontFamily: "var(--font-serif)" }}>
              Programează-te
            </h2>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Trimite-ne un mesaj sau sună. Revenim rapid cu o confirmare și o propunere de interval.
            </p>

            <div className="mt-8 space-y-3">
              <div className="lux-cardW block p-5">
                <div className="text-xs text-ink/55">Telefon</div>
                <div className="mt-1 text-sm font-semibold text-ink">{PHONE}</div>
              </div>
              <div className="lux-cardW block p-5">
                <div className="text-xs text-ink/55">Adresa</div>
                <div className="mt-1 text-sm font-semibold text-ink">{WHATSAPP}</div>
              </div>
              <div className="lux-cardW block p-5">
                <div className="text-xs text-ink/55">Email</div>
                <div className="mt-1 text-sm font-semibold text-ink">{EMAIL}</div>
              </div>
            </div>

          </div>

          <div className="md:col-span-7 md:self-end">
            <div className="rounded-xl3 border border-black/10 bg-white shadow-soft p-6 md:p-8">
              <div className="text-sm font-semibold text-ink">Spune-ne cu ce te ajutăm</div>

              <form className="mt-6 grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="grid gap-2">
                    <span className="text-xs text-ink/60">Nume</span>
                    <input
                      className="h-11 rounded-xl border border-black/10 bg-paper px-4 text-sm outline-none focus:ring-2 focus:ring-gold/30"
                      placeholder="Nume și prenume"
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs text-ink/60">Telefon</span>
                    <input
                      className="h-11 rounded-xl border border-black/10 bg-paper px-4 text-sm outline-none focus:ring-2 focus:ring-gold/30"
                      placeholder="07xx xxx xxx"
                    />
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className="text-xs text-ink/60">Mesaj</span>
                  <textarea
                    className="min-h-[120px] rounded-xl border border-black/10 bg-paper px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gold/30"
                    placeholder="Ce îți dorești să rezolvăm?"
                  />
                </label>

                <button type="button" className="lux-btn-gold w-full">
                  Trimite
                </button>

                <p className="text-xs text-ink/55">
                  Prin trimiterea formularului ești de acord să te contactăm pentru programare.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
