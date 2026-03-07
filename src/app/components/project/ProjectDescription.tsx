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
  text-[10px]
  sm:text-[13px]
  md:text-[15px]
  max-w-[240px]
  sm:max-w-none
  mx-auto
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
