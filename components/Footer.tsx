import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 py-12 bg-ink">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <Image src="/logo.png" alt="Deos Dental" width={160} height={60} className="h-12 w-auto" />
            <p className="mt-4 text-sm text-white">
              Stomatologie premium cu accent pe tehnologie, confort și rezultate.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Sitemap</div>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><a className="hover:text-paper" href="/#despre">Despre</a></li>
              <li><a className="hover:text-paper" href="/#tratamente">Tratamente</a></li>
              <li><a className="hover:text-paper" href="/tratamente">Lista completă</a></li>
              <li><a className="hover:text-paper" href="/#faq">Întrebări frecvente</a></li>
              <li><a className="hover:text-paper" href="/contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Program</div>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>Luni–Vineri: 09:00–20:00</li>
              <li>Sâmbătă: 10:00–14:00</li>
              <li>Duminică: închis</li>
            </ul>
            <div className="mt-4 text-sm text-white/75">
              Telefon: <span className="text-white/90">0310 051 152</span>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Legal</div>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><a className="hover:text-paper" href="#">Politica de confidențialitate</a></li>
              <li><a className="hover:text-paper" href="#">Termeni și condiții</a></li>
              <li><a className="hover:text-paper" href="/contact">Contact</a></li>
            </ul>

            <a
              href="https://sky.ro"
              className="mt-6 inline-flex items-center gap-3 rounded-xl border border-paper/20 bg-white px-4 py-3 hover:bg-paper/10 transition"
              target="_blank"
              rel="noreferrer"
            >
              <span className="text-xs text-ink/65">Powered by</span>
              <Image src="/skyro_logo_wide.png" alt="Sky.ro" width={150} height={28} className="h-5 w-auto" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white">
          <div>© {new Date().getFullYear()} Deos Dental. Toate drepturile rezervate.</div>
        </div>
      </div>
    </footer>
  );
}