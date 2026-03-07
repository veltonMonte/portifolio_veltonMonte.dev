import { Project } from "@/types/ProjectTypes";

export default function ProjectDescription({ project }: { project: Project }) {
  return (
    <article>
      <h3
        className="
  gimbal-font 
  text-white 
  mb-6 
  /* Mobile: 12px fixo | Tablet/Desktop: escala de 18px a 24px */
  text-[12px] sm:text-[clamp(18px,2vw,15px)]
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
