import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative z-10 flex flex-col items-center w-full text-center px-4 py-10">
      <h1 className="gimbal-font landing-title animate-fadeInUp">
        VELTON <br className="block md:hidden" />
        MONTEIRO
      </h1>

      {/* Linha decorativa responsiva */}
      <div className="w-[30%] max-w-[180px] h-[1px] bg-white/30 mt-8 mb-6 animate-fadeIn delay-400"></div>

      <div className="hero-subtitle">
        <p className="text-[12px] sm:text-[15px] tracking-[0.2em] uppercase text-white font-light px-2">
          Full Stack Developer
        </p>

        <p className="mt-2 text-[10px] sm:text-[12px] uppercase tracking-[0.15em] text-white/70 px-4">
          Building modern web applications
        </p>

        <Link href="/portifolio" className="portfolio-btn mt-10 inline-block">
          Ver Portfólio
        </Link>
      </div>
    </div>
  );
}