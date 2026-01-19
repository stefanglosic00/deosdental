export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="lux-label">Contact</p>
          <h2
            className="mt-3 text-3xl md:text-4xl text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Solicită o programare
          </h2>
          <p className="mt-3 text-ink/65">
            Completează formularul, iar echipa revine cu detalii.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          {/* FORM */}
          <div className="lux-surface lux-inset p-6 md:p-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="lux-label">Formular</div>
                <div className="mt-2 text-lg font-semibold text-ink">
                  Detalii rapide
                </div>
              </div>
              <span className="hidden md:inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-ink/70">
                Răspuns în cel mai scurt timp
              </span>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <input className="lux-input" placeholder="Nume" />
              <input className="lux-input" placeholder="Telefon" />
            </div>

            <div className="mt-3">
              <input className="lux-input" placeholder="Email" />
            </div>

            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              <select className="lux-input">
                <option>Locație</option>
                <option>București</option>
                <option>Cluj</option>
              </select>
              <select className="lux-input">
                <option>Serviciu</option>
                <option>Chirurgie laser</option>
                <option>Implanturi</option>
                <option>Dinți 24h</option>
                <option>Smile 360</option>
                <option>Copii</option>
              </select>
            </div>

            <div className="mt-3">
              <textarea
                rows={5}
                className="lux-input resize-none"
                placeholder="Mesaj"
              />
            </div>

            <button className="mt-5 w-full lux-btn-gold">
              Trimite solicitarea
            </button>

            <div className="mt-5 lux-divider" />
            <p className="mt-4 text-xs text-ink/50">
              Trimiterea este informativă. Echipa confirmă detaliile ulterior.
            </p>
          </div>

          {/* DETAILS */}
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="lux-surface lux-inset p-6">
                <div>
                  <div className="lux-label">Telefon</div>
                  <div className="mt-2 text-lg font-semibold text-ink">
                    0310.051.152
                  </div>
                </div>

                <div className="mt-5 lux-divider" />

                <div className="mt-5">
                  <div className="lux-btn-black lux-static">
                    Sună
                  </div>
                </div>
              </div>

              <div className="lux-surface lux-inset p-6">
                <div>
                  <div className="lux-label">Email</div>
                  <div className="mt-2 text-lg font-semibold text-ink">
                    programari@deosdental.ro
                  </div>
                </div>

                <div className="mt-5 lux-divider" />

                <div className="mt-5">
                  <div className="lux-btn-black lux-static">
                    Trimite email
                  </div>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="lux-surface lux-inset p-6">
                <div>
                  <div className="lux-label">București</div>
                  <div className="mt-2 text-lg font-semibold text-ink">
                    Strada Speranței 20
                  </div>
                </div>

                <div className="mt-5 lux-divider" />

                <div className="mt-5">
                  <div className="lux-btn-black lux-static">
                    Vezi hartă
                  </div>
                </div>
              </div>

              <div className="lux-surface lux-inset p-6">
                <div>
                  <div className="lux-label">Cluj-Napoca</div>
                  <div className="mt-2 text-lg font-semibold text-ink">
                    Henri Barbusse 59–61
                  </div>
                </div>

                <div className="mt-5 lux-divider" />

                <div className="mt-5">
                  <div className="lux-btn-black lux-static">
                    Vezi hartă
                  </div>
                </div>
              </div>
            </div>

            {/* PROGRAM (not dark slab) */}
            <div className="lux-surface lux-inset p-6">
              <div>
                <div className="lux-label">Program</div>
                <div className="mt-2 text-lg font-semibold text-ink">
                  Ore de funcționare
                </div>
              </div>

              <div className="mt-5 lux-divider" />

              <div className="mt-5 grid sm:grid-cols-2 gap-4 text-sm text-ink/70">
                <div>
                  <div className="font-semibold text-ink">Luni–Vineri</div>
                  <div>09:00–19:00</div>
                </div>
                <div>
                  <div className="font-semibold text-ink">Sâmbătă</div>
                  <div>09:00–14:00</div>
                </div>
              </div>
            </div>
          </div>
          {/* /DETAILS */}
        </div>
      </div>
    </section>
  );
}