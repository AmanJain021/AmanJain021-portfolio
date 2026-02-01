// src/components/Skills.tsx
import { skills } from "@/data/skills";

function SkillBlock({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h3 className="font-semibold mb-3">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="px-3 py-1 text-sm rounded-md border"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="grid md:grid-cols-2 gap-10">
        <SkillBlock title="Languages" items={skills.languages} />
        <SkillBlock title="Libraries" items={skills.libraries} />
        <SkillBlock title="Tools" items={skills.tools} />
        <SkillBlock title="Concepts" items={skills.concepts} />
      </div>
    </section>
  );
}
