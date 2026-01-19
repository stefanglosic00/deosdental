import SectionWave from "./SectionWave";

type Props = {
  kicker?: string;
  title: string;
  subtitle?: string;
  /** Optional background image in /public */
  bgImage?: string;
};

export default function PageHero({ kicker, title, subtitle, bgImage }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      {/* Optional background */}
      {bgImage ? (
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
      <div className="absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full blur-3xl bg-gold/12" />
      <div className="absolute -bottom-32 -left-24 h-[560px] w-[560px] rounded-full blur-3xl bg-gold/10" />

      <div className="relative lux-container pt-32 md:pt-36 pb-20 md:pb-24">
        {kicker ? <p className="lux-kicker">{kicker}</p> : null}
        <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-[1.05]" style={{ fontFamily: "var(--font-serif)" }}>
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-2xl text-paper/75 text-base md:text-lg leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <SectionWave color="#F7F5F1" />
      </div>
    </section>
  );
}
