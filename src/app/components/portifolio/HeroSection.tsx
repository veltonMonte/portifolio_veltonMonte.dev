export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-8 py-20">
      
      {/* Container do título forçando alinhamento */}
      <div className="flex flex-col items-center w-full">
        <h1
          className="
          gimbal-font
          text-white
          font-light
          /* Ajuste de escala para mobile extremo */
          text-[28px]
          sm:text-[42px]
          md:text-[56px]
          lg:text-[70px]
          /* Evita sobreposição de linhas e centra */
          leading-[1.1]
          sm:leading-[0.9]
          tracking-tight
          animate-fadeInUp
          max-w-[95vw]
          mx-auto
          "
        >
          FULL STACK <br className="block sm:hidden" /> DEVELOPER
        </h1>
      </div>

      <p className="mt-8 text-white/50 max-w-md sm:max-w-xl uppercase tracking-[0.12em] text-[10px] sm:text-[12px] animate-fadeInUp px-4 mx-auto">
        Focused on scalable architecture and clean code.
      </p>

    </section>
  );
}