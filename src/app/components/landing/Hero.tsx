import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative z-10 flex flex-col items-center w-full">
      <h1 className="gimbal-font text-white landing-title animate-fadeInUp">
        VELTON <br className="md:hidden" />
        MONTEIRO
      </h1>

      <div className="w-[40%] h-[1px] bg-white/30 mt-12 mb-10 animate-fadeIn delay-400"></div>

      <div className="hero-subtitle">
        <p className="text-[15px] tracking-[0.25em] uppercase text-white font-light">
          Full Stack Developer
        </p>

        <p className="mt-2 text-[12px] uppercase tracking-[0.18em] text-white/80">
          Building modern web applications
        </p>

        <Link href="/portifolio" className="portfolio-btn mt-12 inline-block">
          Ver Portfólio
        </Link>
      </div>
    </div>
  );
}