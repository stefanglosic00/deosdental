function TrustItem({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="lux-cardW p-6">
      <div className="flex items-start gap-4">
        <div className="h-11 w-11 rounded-2xl border border-black/10 bg-ivory flex items-center justify-center text-gold">
          {icon}
        </div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-black/60 mt-1">{subtitle}</div>
        </div>
      </div>
    </div>
  );
}

export default function TrustStrip() {
  return (
    <section className="py-10 bg-white -mt-10 relative z-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-4 md:grid-cols-4">
          <TrustItem
            title="Control"
            subtitle="Proceduri selectate, ritm predictibil."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2v6M12 16v6M2 12h6M16 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            }
          />
          <TrustItem
            title="Confort"
            subtitle="Focus pe experiență și calm."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 21s-7-4.4-7-11a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 6.6-7 11-7 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            }
          />
          <TrustItem
            title="Plan clar"
            subtitle="Pași explicați, monitorizare."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M7 4h10v16H7z" stroke="currentColor" strokeWidth="2"/>
                <path d="M9 8h6M9 12h6M9 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            }
          />
          <TrustItem
            title="Două locații"
            subtitle="București & Cluj-Napoca."
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 21s6-4.6 6-10a6 6 0 1 0-12 0c0 5.4 6 10 6 10Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}