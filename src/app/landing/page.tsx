"use client";

import "../globals.css";
import { Github } from "lucide-react";
import Link from "next/link";

export default function Landing() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
      {/* HEADER */}
      <header className="absolute top-8 left-0 w-full px-8 flex justify-between items-center z-50 animate-fadeIn">
        <Link href="/" className="brand-logo cursor-pointer">
          veltonMonte.dev
        </Link>

        <a
          href="https://github.com/veltonMonte"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link-btn"
        >
          <Github size={20} strokeWidth={1.5} />
          <span className="ml-2 text-[10px] tracking-[0.2em] uppercase hidden sm:inline">
            GitHub
          </span>
        </a>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Adicionada a classe landing-title e animate-fadeInUp */}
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

          <Link href="/home" className="portfolio-btn mt-12 inline-block">
            Ver Portfólio
          </Link>
        </div>
      </div>
    </main>
  );
}
