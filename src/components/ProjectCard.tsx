// src/components/ProjectCard.tsx
import Link from "next/link";
import { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block border rounded-lg p-6 hover:shadow-md transition"
    >
      <h3 className="text-xl font-semibold mb-2">
        {project.title}
      </h3>
      <p className="text-sm mb-4 opacity-80">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 border rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
