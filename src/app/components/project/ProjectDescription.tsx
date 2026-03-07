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
  text-[clamp(10px,3vw,16px)]
  max-w-[90vw]
  mx-auto
  leading-tight
  "
>
  SOBRE O <br />
  DESENVOLVIMENTO
</h3>

      <p className="text-white/80 leading-relaxed text-xl font-light">
        {project.longDescription}
      </p>
    </article>
  );
}
