import { Project } from "@/types/ProjectTypes";

export default function ProjectDescription({ project }: { project: Project }) {
  return (
    <article>
<h3
  className="
    gimbal-font 
    text-white 
    mb-6 
    /* Reduzimos a letra e o espaçamento para comprimir a largura */
    tracking-tighter 
    text-[10px] 
    sm:text-[clamp(14px,2vw,18px)]
    max-w-[80vw]
    mx-auto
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
