export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">

      <h1
        className="
        gimbal-font
        text-white
        font-light
        leading-[0.9]
        tracking-[-0.02em]
        text-[32px]
        sm:text-[42px]
        md:text-[56px]
        lg:text-[70px]
        animate-fadeInUp
        max-w-[95vw]
        "
      >
        FULL STACK <br className="hidden sm:block" /> DEVELOPER
      </h1>

      <p className="mt-6 text-white/50 max-w-xl uppercase tracking-[0.15em] text-[11px] sm:text-[12px] animate-fadeInUp">
        Focused on scalable architecture and clean code.
      </p>

    </section>
  );
}