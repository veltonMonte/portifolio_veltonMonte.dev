import Link from "next/link";
import { Github, Globe } from "lucide-react";
import { Project } from "@/types/ProjectTypes";

export default function ProjectHeader({ project }: { project: Project }) {
  return (
    <header className="mb-16">
      <h3
        className="
  gimbal-font 
  text-white 
  mb-6 
  /* Mobile: 12px fixo | Tablet/Desktop: escala de 18px a 24px */
  text-[12px] sm:text-[clamp(18px,2vw,24px)]
"
      >
        Sobre o Desenvolvimento
      </h3>

      <p className="text-white/40 uppercase tracking-[0.3em] text-xs mb-6">
        {project.category}
      </p>

      <p className="text-white/80 text-xl max-w-2xl font-light leading-relaxed">
        {project.description}
      </p>

      <div className="flex gap-4 mt-8">
        <Link
          href={project.github}
          target="_blank"
          className="github-link-btn flex items-center gap-3"
        >
          <Github size={18} />
          Code
        </Link>

        {project.live !== "#" && (
          <a
            href={project.live}
            target="_blank"
            className="github-link-btn flex items-center gap-3"
          >
            <Globe size={18} />
            Live
          </a>
        )}
      </div>
    </header>
  );
}
