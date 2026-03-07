import { Project } from "@/types/ProjectTypes";

export default function ProjectDescription({ project }: { project: Project }) {
  return (
    <article>
      <h3
        className="
  gimbal-font
  text-white
  mb-6
  text-center
  tracking-tight
  text-[clamp(9px,3vw,14px)]
  max-w-[90vw]
  mx-auto
  break-words
  leading-tight
  "
      >
        SOBRE O <br className="sm:hidden" />
        DESENVOLVIMENTO
      </h3>

      <p className="text-white/80 leading-relaxed text-xl font-light">
        {project.longDescription}
      </p>
    </article>
  );
}
