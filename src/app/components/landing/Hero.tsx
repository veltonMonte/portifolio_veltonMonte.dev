import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative z-10 flex flex-col items-center w-full text-center px-4">

      <h1
        className="
        gimbal-font
        text-white
        animate-fadeInUp
        leading-[0.9]
        tracking-[-0.02em]
        text-[34px]
        sm:text-[48px]
        md:text-[64px]
        lg:text-[80px]
        max-w-[95vw]
        "
      >
        VELTON <br className="md:hidden" /> MONTEIRO
      </h1>

      <div className="w-[40%] max-w-[220px] h-[1px] bg-white/30 mt-10 mb-8 animate-fadeIn delay-400"></div>

      <div className="hero-subtitle">

        <p className="text-[13px] sm:text-[15px] tracking-[0.22em] uppercase text-white font-light">
          Full Stack Developer
        </p>

        <p className="mt-2 text-[11px] sm:text-[12px] uppercase tracking-[0.18em] text-white/80">
          Building modern web applications
        </p>

        <Link
          href="/portifolio"
          className="portfolio-btn mt-10 inline-block"
        >
          Ver Portfólio
        </Link>

      </div>

    </div>
  );
}