import Image from "next/image"
import { Project } from "@/types/ProjectTypes"

export default function ProjectImage({ project }: { project: Project }) {
  return (
    <div className="glass-card aspect-video w-full rounded-3xl overflow-hidden relative">

      <Image
        src={project.img}
        alt={project.title}
        fill
        className="object-cover"
      />

    </div>
  )
}