"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Github, Globe, ArrowLeft, ChevronRight } from "lucide-react";

// DADOS DOS PROJETOS
const PROJECTS_DATABASE = {
  "trailer-hub": {
    title: "Trailer Hub",
    category: "Plataforma de Streaming",
    description: "Um hub centralizado para explorar os últimos trailers e lançamentos de filmes com uma interface imersiva.",
    longDescription: "O Trailer Hub foi desenvolvido para proporcionar uma experiência cinematográfica aos usuários. Utilizei a API do TMDB para dados em tempo real e foquei em uma navegação fluida com framer-motion.",
    stack: ["Next.js", "Tailwind CSS", "TMDB API", "Framer Motion"],
    github: "https://github.com/veltonMonte",
    live: "https://trailer-hub-demo.com",
    stats: { year: "2024", role: "Full Stack", duration: "3 meses" }
  },
  "ordem-servico": {
    title: "Ordem de Serviço",
    category: "Sistema de Gestão (SaaS)",
    description: "Sistema robusto para controle de ordens de serviço, clientes e fluxo financeiro para empresas de manutenção.",
    longDescription: "Focado em produtividade, este sistema permite a geração de PDFs, controle de estoque de peças e histórico completo de interações com o cliente, tudo em um dashboard intuitivo.",
    stack: ["React", "Node.js", "PostgreSQL", "Prisma"],
    github: "https://github.com/veltonMonte",
    live: "#",
    stats: { year: "2023", role: "Backend Focus", duration: "5 meses" }
  },
  "ecommerce-api": {
    title: "E-commerce API",
    category: "Backend Infrastructure",
    description: "API escalável para e-commerce com gestão de inventário, autenticação JWT e integração de pagamentos.",
    longDescription: "Uma solução backend pura, focada em segurança e performance. Implementa padrões de arquitetura limpa (Clean Architecture) e testes automatizados para garantir a integrabilidade.",
    stack: ["Node.js", "Express", "MongoDB", "Jest"],
    github: "https://github.com/veltonMonte",
    live: "#",
    stats: { year: "2024", role: "Backend Developer", duration: "2 meses" }
  }
};

export default function ProjectDetails() {
  const { id } = useParams();
  const project = PROJECTS_DATABASE[id as keyof typeof PROJECTS_DATABASE];

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="gimbal-font text-4xl mb-6">Projeto não encontrado</h1>
          <Link href="/home" className="portfolio-btn">Voltar ao Início</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* NAVEGAÇÃO SUPERIOR */}
        <nav className="flex items-center gap-4 mb-12 animate-fadeIn text-[10px] tracking-[0.3em] uppercase text-white/40">
          <Link href="/home" className="hover:text-white transition-colors">Portfólio</Link>
          <ChevronRight size={12} />
          <span className="text-white">Detalhes do Projeto</span>
        </nav>

        {/* HEADER DO PROJETO */}
        <header className="mb-16">
          <h1 className="gimbal-font text-white text-[clamp(40px,10vw,90px)] leading-none mb-6 animate-fadeInUp">
            {project.title}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center gap-8 animate-fadeInUp delay-200">
            <p className="text-white/60 text-lg max-w-2xl font-light">
              {project.description}
            </p>
            <div className="flex gap-4">
              <a href={project.github} target="_blank" className="github-link-btn">
                <Github size={18} /> <span className="text-[10px] uppercase tracking-widest">Code</span>
              </a>
              {project.live !== "#" && (
                <a href={project.live} target="_blank" className="github-link-btn border-white/40 bg-white/10">
                  <Globe size={18} /> <span className="text-[10px] uppercase tracking-widest">Live</span>
                </a>
              )}
            </div>
          </div>
        </header>

        {/* GRID DE CONTEÚDO */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          
          {/* DETALHES TÉCNICOS (COLUNA MENOR) */}
          <aside className="space-y-12 animate-fadeInUp delay-400">
            <div className="glass-card p-8 rounded-2xl border-white/5">
              <h3 className="text-white/30 text-[10px] uppercase tracking-[0.4em] mb-6">Especificações</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-white/40 text-[10px] uppercase mb-1">Ano</p>
                  <p className="text-white font-light">{project.stats.year}</p>
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase mb-1">Stack Principal</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.stack.map(tech => (
                      <span key={tech} className="text-[9px] border border-white/10 px-2 py-1 rounded text-white/70 uppercase">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* DESCRIÇÃO LONGA (COLUNA MAIOR) */}
          <div className="lg:col-span-2 space-y-12 animate-fadeInUp delay-200">
            <div className="glass-card aspect-video w-full rounded-3xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              <div className="w-full h-full flex items-center justify-center text-white/10 italic text-xl">
                {project.title} Visual Preview
              </div>
            </div>

            <article className="prose prose-invert max-w-none">
              <h3 className="gimbal-font text-2xl text-white mb-6">Sobre o Desenvolvimento</h3>
              <p className="text-white/70 leading-relaxed text-lg font-light">
                {project.longDescription}
              </p>
            </article>
          </div>

        </div>

        {/* FOOTER DA PÁGINA */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex justify-between items-center animate-fadeIn">
          <Link href="/home" className="text-white/50 hover:text-white transition-colors flex items-center gap-2 uppercase text-[10px] tracking-widest">
            <ArrowLeft size={14} /> Voltar
          </Link>
          <p className="text-white/10 text-[10px] uppercase tracking-[0.5em]">Velton Monteiro © 2026</p>
        </footer>
      </div>
    </main>
  );
}