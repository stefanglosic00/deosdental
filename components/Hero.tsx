export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-ink">
      {/* Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/dental-clinic-video.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/80" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 h-full flex flex-col justify-end pb-24 pt-16">
          <h1
            className="text-paper text-4xl md:text-6xl leading-[1.02]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Precizie, control,
            <span className="block text-gold2">confort.</span>
          </h1>
  
          <p className="mt-5 max-w-2xl text-paper/70 text-base md:text-lg leading-relaxed">
            Evaluare atentă, plan clar și monitorizare într-un ritm predictibil.
          </p>
  
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button className="lux-btn-gold w-full sm:w-auto">Programează-te</button>
            <button className="lux-btn border border-white/15 bg-white/5 text-paper w-full sm:w-auto">
              Vezi serviciile
            </button>
          </div>
  
        </div>
    </section>
  );
}