import { projectDetails } from "@/data/projectDetails";
import { notFound } from "next/navigation";

type Props = {
  params: {
    slug: string;
  };
};

export default function ProjectDetail({ params }: Props) {
  const project =
    projectDetails[
      params.slug as keyof typeof projectDetails
    ];

  if (!project) return notFound();

  return (
    <main className="px-6 py-16 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">
        {project.title}
      </h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2">
          Overview
        </h2>
        <p>{project.overview}</p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2">
          Problem Statement
        </h2>
        <p>{project.problem}</p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2">
          Approach
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          {project.approach.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2">
          Tools & Technologies
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="px-3 py-1 border rounded-md text-sm"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">
          Results & Insights
        </h2>
        <p>{project.results}</p>
      </section>
    </main>
  );
}