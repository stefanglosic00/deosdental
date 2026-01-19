"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import SectionWave from "./SectionWave";

type T = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

function IconWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-gold/25 bg-black/35 text-gold">
      {children}
    </div>
  );
}

const treatments: T[] = [
  {
    title: "Implantologie",
    desc: "Înlocuim dinții lipsă cu soluții stabile, planificate digital.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 20c0-6 2-9 5-9s5 3 5 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 11c0-5 1.5-8 3-8s3 3 3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Dinți ficși în 24h",
    desc: "Pentru cazuri eligibile o arcadă fixă provizorie, apoi etapizarea corectă.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3l3 6 6 1-4.5 4.4 1.2 6.3L12 18l-5.7 2.7 1.2-6.3L3 10l6-1 3-6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Estetică dentară",
    desc: "Albire, fațete, reconstrucții cu rezultat natural, nu artificial.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3l3 6 6 1-4.5 4.4 1.2 6.3L12 18l-5.7 2.7 1.2-6.3L3 10l6-1 3-6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Protetică",
    desc: "Refacem funcția și estetica: coroane, punți, proteze moderne.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 20h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 20V10a3 3 0 1 1 6 0v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 6V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Endodonție",
    desc: "Tratament de canal cu atenție la detalii și control radiologic.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 20h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 20V10a3 3 0 1 1 6 0v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 6V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Profilaxie",
    desc: "Curățare profesională și prevenție pentru sănătate pe termen lung.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 8v8M17 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9.5 10.5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9.5 13.5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Parodontologie",
    desc: "Tratăm gingiile și țesuturile de suport ale dinților.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 8v8M17 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9.5 10.5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9.5 13.5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Stomatologie copii",
    desc: "Abordare calmă, pași mici, fără grabă. Explicăm pe înțeles.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3l3 6 6 1-4.5 4.4 1.2 6.3L12 18l-5.7 2.7 1.2-6.3L3 10l6-1 3-6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Urgențe",
    desc: "Durere, infecții, fracturi găsim soluția rapid și corect.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 20h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 20V10a3 3 0 1 1 6 0v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 6V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function TreatmentsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Sync active index with scroll position
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      const cardWidth = cardRefs.current[0]?.offsetWidth || 0;
      const gap = 24; // tailwind gap-6 = 24px
      const itemWidth = cardWidth + gap;
      const scrollPosition = carousel.scrollLeft;
      const newIndex = Math.round(scrollPosition / itemWidth);
      
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [activeIndex]);
  return (
    <section id="tratamente" className="relative bg-ink text-paper overflow-hidden">
      {/* Background image + overlays */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url('/dental-jaw-model.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      <div className="absolute -top-28 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative lux-container py-16 md:py-20">
        <div className="text-center">
          <p className="lux-kicker">Tratamente</p>
          <h2 className="mt-4 text-4xl md:text-6xl font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
            Tratamente, prezentate clar.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-paper/70">
            Alegem împreună varianta potrivită și îți explicăm pașii înainte să începem.
          </p>
        </div>

        <div className="mt-12 relative md:hidden">
          <div 
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide" 
            style={{ scrollBehavior: 'smooth' }}
            onScroll={(e) => {
              const scrollPosition = e.currentTarget.scrollLeft;
              const containerWidth = e.currentTarget.offsetWidth;
              const newIndex = Math.round(scrollPosition / containerWidth);
              
              if (newIndex !== activeIndex && newIndex >= 0 && newIndex < treatments.length) {
                setActiveIndex(newIndex);
              }
            }}
          >
            {treatments.map((t, index) => (
              <div
                key={t.title}
                ref={(el) => { cardRefs.current[index] = el; }}
                className="bg-ink/60 p-7 rounded-xl border-2 border-gold/30 flex-shrink-0 w-full snap-start"
                style={{ minWidth: '100%' }}
              >
                <div className="flex items-start gap-4">
                  <IconWrap>{t.icon}</IconWrap>
                  <div>
                    <div className="text-lg font-semibold">{t.title}</div>
                    <p className="mt-2 text-sm text-paper/70 leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {treatments.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${index === activeIndex ? 'bg-gold' : 'bg-paper/30'}`}
                onClick={() => {
                  const containerWidth = carouselRef.current?.offsetWidth || 0;
                  const scrollPosition = index * containerWidth;
                  
                  carouselRef.current?.scrollTo({
                    left: scrollPosition,
                    behavior: 'smooth'
                  });
                  setActiveIndex(index);
                }}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 hidden md:block">
          <div className="relative">
            <button
              onClick={() => {
                const cardWidth = cardRefs.current[0]?.offsetWidth || 0;
                const gap = 24; // tailwind gap-6 = 24px
                const itemWidth = cardWidth + gap;
                const newIndex = Math.max(0, activeIndex - 1);
                const scrollPosition = newIndex * itemWidth;
                
                carouselRef.current?.scrollTo({
                  left: scrollPosition,
                  behavior: 'smooth'
                });
                setActiveIndex(newIndex);
              }}
              disabled={activeIndex === 0}
              className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-ink/80 text-gold backdrop-blur-sm hover:bg-ink hover:border-gold transition ${
                activeIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              aria-label="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div 
              ref={carouselRef}
              className="treatment-carousel flex gap-6 overflow-x-auto scrollbar-hide" 
              style={{ scrollBehavior: 'smooth' }}
            >
              {treatments.map((t, index) => (
                <div
                  key={t.title}
                  ref={(el) => { cardRefs.current[index] = el; }}
                  className="bg-ink/80 p-7 rounded-xl border-2 border-gold/30 flex-shrink-0 w-full max-w-[calc(33.333%-1rem)]"
                >
                  <div className="flex items-start gap-4">
                    <IconWrap>{t.icon}</IconWrap>
                    <div>
                      <div className="text-lg font-semibold">{t.title}</div>
                      <p className="mt-2 text-sm text-paper/70 leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                const cardWidth = cardRefs.current[0]?.offsetWidth || 0;
                const gap = 24; // tailwind gap-6 = 24px
                const itemWidth = cardWidth + gap;
                const maxIndex = treatments.length - 3;
                const newIndex = Math.min(maxIndex, activeIndex + 1);
                const scrollPosition = newIndex * itemWidth;
                
                carouselRef.current?.scrollTo({
                  left: scrollPosition,
                  behavior: 'smooth'
                });
                setActiveIndex(newIndex);
              }}
              disabled={activeIndex === treatments.length - 3}
              className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-ink/80 text-gold backdrop-blur-sm hover:bg-ink hover:border-gold transition ${
                activeIndex === treatments.length - 3 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              aria-label="Next"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: treatments.length - 2 }).map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${index === activeIndex ? 'bg-gold' : 'bg-paper/30'}`}
                onClick={() => {
                  const cardWidth = cardRefs.current[0]?.offsetWidth || 0;
                  const gap = 24; // tailwind gap-6 = 24px
                  const itemWidth = cardWidth + gap;
                  const scrollPosition = index * itemWidth;
                  
                  carouselRef.current?.scrollTo({
                    left: scrollPosition,
                    behavior: 'smooth'
                  });
                  setActiveIndex(index);
                }}
              />
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
