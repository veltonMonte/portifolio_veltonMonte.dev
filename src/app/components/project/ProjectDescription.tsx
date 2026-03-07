import { Project } from "@/types/ProjectTypes"

export default function ProjectDescription({ project }: { project: Project }) {
  return (
    <article>

      <h3 className="gimbal-font text-[clamp(18px,4vw,23px)] text-white mb-6">
        Sobre o Desenvolvimento
      </h3>

      <p className="text-white/80 leading-relaxed text-xl font-light">
        {project.longDescription}
      </p>

    </article>
  )
}