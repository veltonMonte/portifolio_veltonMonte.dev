import { Project } from "@/types/ProjectTypes";

export default function ProjectDescription({ project }: { project: Project }) {
  return (
    <article>
      <h3 className="gimbal-font text-white mb-6 tracking-tight text-[9px] sm:text-[12px] md:text-[14px] text-center leading-tight">
        Sobre o <br className="sm:hidden" /> Desenvolvimento
      </h3>

      <p className="text-white/80 leading-relaxed text-xl font-light">
        {project.longDescription}
      </p>
    </article>
  );
}
