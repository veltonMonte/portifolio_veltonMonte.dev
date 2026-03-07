import { Project } from "@/types/ProjectTypes";

export default function ProjectDescription({ project }: { project: Project }) {
  return (
    <article>
      <h3
        className="
  gimbal-font 
  text-white 
  mb-6 
  /* Mobile: 14px fixo | Tablet/Desktop: escala suave até 20px */
  text-[14px] sm:text-[clamp(16px,2vw,20px)]
"
      >
        Sobre o Desenvolvimento
      </h3>

      <p className="text-white/80 leading-relaxed text-xl font-light">
        {project.longDescription}
      </p>
    </article>
  );
}
