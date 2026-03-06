"use client";

import "../globals.css";
import { useEffect, useRef, useState } from "react";
import {
  Github,
  Mail,
  Linkedin,
  Code2,
  Layers,
  User,
  Terminal,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";

/* -------------------------------------------------------------------------- */
/* COMPONENTE DE ANIMAÇÃO AO ROLAR (REVEAL)                                   */
/* -------------------------------------------------------------------------- */
const Reveal = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="transition-all duration-1000 ease-out"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(40px)",
      }}
    >
      {children}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* COMPONENTES AUXILIARES                                                     */
/* -------------------------------------------------------------------------- */

function StackItem({
  name,
  logo,
  color,
}: {
  name: string;
  logo: string;
  color: string;
}) {
  return (
    <div className="glass-card p-6 flex flex-col items-center justify-center gap-4 group hover:border-white/40 transition-all cursor-default rounded-2xl">
      <img
        src={`https://cdn.simpleicons.org/${logo}/${color}`}
        alt={name}
        className="w-10 h-10 opacity-50 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
      />
      <span className="text-[9px] tracking-[0.2em] uppercase text-white/40 group-hover:text-white transition-colors text-center">
        {name}
      </span>
    </div>
  );
}

function ProjectCard({
  title,
  desc,
  techs,
}: {
  title: string;
  desc: string;
  techs: string[];
}) {
  return (
    <div className="glass-card !rounded-[32px] p-8 flex flex-col h-full hover:bg-white/5 transition-all border border-white/10 group">
      <div className="h-48 mb-6 rounded-[24px] bg-gradient-to-br from-blue-600/10 to-purple-600/10 flex items-center justify-center border border-white/5 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity grainy-bg"></div>
        <Terminal
          size={40}
          className="text-white/10 group-hover:text-white/30 transition-all"
        />
      </div>
      <h3 className="text-lg tracking-widest uppercase mb-4">{title}</h3>
      <p className="text-xs text-white/40 leading-relaxed mb-6 flex-grow">
        {desc}
      </p>
      <div className="flex flex-wrap gap-2 mb-8">
        {techs.map((t) => (
          <span
            key={t}
            className="text-[8px] border border-white/10 px-2 py-1 rounded-full text-white/30 lowercase"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="pt-4 border-t border-white/5">
        <a
          href="https://github.com/veltonMonte"
          target="_blank"
          className="github-link-btn w-full !opacity-100 flex justify-center gap-3"
        >
          <Github size={16} />
          <span className="text-[10px] tracking-widest uppercase">
            View Repository
          </span>
        </a>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PÁGINA PRINCIPAL (HOME)                                                    */
/* -------------------------------------------------------------------------- */

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen relative text-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-[100] backdrop-blur-md border-b border-white/10 bg-black/20 px-8 py-4 flex justify-between items-center animate-fadeIn">
        <Link href="/" className="brand-logo cursor-pointer">
          veltonMonte.dev
        </Link>

        <div className="hidden md:flex gap-10 text-[20px] uppercase tracking-[0.6em] text-white/70 font-light">
          {["stack", "projects", "about", "contact"].map((id) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="hover:text-white transition-colors"
            >
              {id}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/veltonMonte"
            target="_blank"
            className="github-link-btn !opacity-100"
          >
            <Github size={18} />
          </a>
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-center gap-10 text-xl uppercase tracking-widest animate-fadeIn">
          {["stack", "projects", "about", "contact"].map((id) => (
            <button key={id} onClick={() => scrollToSection(id)}>
              {id}
            </button>
          ))}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="mt-8 text-white/40"
          >
            <X size={32} />
          </button>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="gimbal-font hero-title animate-fadeInUp">
          FULL STACK <br /> DEVELOPER
        </h1>
        <p
          className="mt-6 text-white/50 max-w-xl uppercase tracking-[0.15em] text-[12px] animate-fadeInUp"
          style={{ animationDelay: "0.2s" }}
        >
          Focused on scalable architecture and clean code.
        </p>
      </section>

      {/* TECH STACK SECTION */}
      <section id="stack" className="py-32 px-8 max-w-6xl mx-auto scroll-mt-20">
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <Layers className="text-blue-400" size={24} />
            <h2 className="text-2xl uppercase tracking-[0.3em] font-light">
              Tech Stack
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            <StackItem name="React" logo="react" color="61DAFB" />
            <StackItem name="Node.js" logo="nodedotjs" color="339933" />
            <StackItem name="NestJS" logo="nestjs" color="E0234E" />
            <StackItem name="Spring" logo="springboot" color="6DB33F" />
            <StackItem name="PostgreSQL" logo="postgresql" color="4169E1" />
            <StackItem name="TypeScript" logo="typescript" color="3178C6" />
            <StackItem name="Java" logo="openjdk" color="FFA500" />
            <StackItem name="Docker" logo="docker" color="2496ED" />
            <StackItem name="Prisma" logo="prisma" color="2D3748" />
            <StackItem name="Git" logo="git" color="F05032" />
          </div>
        </Reveal>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="py-32 px-8 max-w-6xl mx-auto scroll-mt-20"
      >
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <Code2 className="text-orange-400" size={24} />
            <h2 className="text-2xl uppercase tracking-[0.3em] font-light">
              Featured Projects
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProjectCard
              title="Trailer Hub"
              desc="Plataforma NestJS para gerenciamento e catálogo de trailers cinematográficos."
              techs={["NestJS", "Prisma", "PostgreSQL"]}
            />
            <ProjectCard
              title="Ordem de Serviço"
              desc="Sistema Spring Boot para controle e organização de serviços técnicos."
              techs={["Java", "Spring Boot", "MySQL"]}
            />
            <ProjectCard
              title="E-commerce API"
              desc="API escalável para gerenciamento de produtos e pedidos em lojas virtuais."
              techs={["Node.js", "TypeScript", "Prisma"]}
            />
          </div>
        </Reveal>
      </section>

      {/* ABOUT SECTION RESTAURADA */}
      <section id="about" className="py-32 px-8 max-w-6xl mx-auto scroll-mt-20">
        <Reveal>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="flex items-center gap-4 mb-8">
                <User className="text-purple-400" size={24} />
                <h2 className="text-2xl uppercase tracking-[0.3em] font-light">
                  About Me
                </h2>
              </div>
              <p className="text-white/60 leading-relaxed mb-6 italic">
                "Desenvolver software não é apenas escrever código, é arquitetar
                soluções que resolvem problemas reais com elegância e
                performance."
              </p>
              <p className="text-white/80 leading-relaxed">
                Sou um desenvolvedor Full Stack apaixonado pelo ecossistema
                JavaScript e Java. Com foco em back-end robusto e front-end
                minimalista, busco sempre as melhores práticas de Clean Code e
                arquitetura escalável. Atualmente focado em criar sistemas que
                suportem alta carga e ofereçam uma experiência de usuário
                fluida.
              </p>
            </div>

            <div className="order-1 md:order-2 glass-card overflow-hidden border-purple-500/20">
              <div className="bg-white/10 px-4 py-2 flex gap-2 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">velton</span> = {"{"} <br />
                &nbsp;&nbsp;role:{" "}
                <span className="text-orange-300">
                  "Full Stack Developer"
                </span>, <br />
                &nbsp;&nbsp;passion:{" "}
                <span className="text-orange-300">
                  "Scalable Systems"
                </span>, <br />
                &nbsp;&nbsp;location:{" "}
                <span className="text-orange-300">"Fortaleza, BR"</span>, <br />
                &nbsp;&nbsp;status:{" "}
                <span className="text-green-400">
                  "Building the future"
                </span>{" "}
                <br />
                {"}"};
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT SECTION RESTAURADA */}
      <section id="contact" className="py-40 px-8 text-center scroll-mt-20">
        <Reveal>
          <div className="max-w-2xl mx-auto glass-card p-12 border-white/5">
            <h2 className="text-2xl uppercase tracking-[0.3em] mb-8 font-light">
              Contact
            </h2>
            <div className="flex flex-col md:flex-row justify-center gap-12">
              <a
                href="mailto:velton@dev.com"
                className="flex items-center gap-3 text-white/60 hover:text-white transition-all hover:scale-105"
              >
                <Mail size={20} /> velton@dev.com
              </a>
              <a
                href="https://linkedin.com/in/veltonmonte"
                target="_blank"
                className="flex items-center gap-3 text-white/60 hover:text-white transition-all hover:scale-105"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="py-12 text-center text-white/20 text-[10px] tracking-widest uppercase">
        © 2026 Velton Monteiro — Designed for Impact
      </footer>
    </div>
  );
}
