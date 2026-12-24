import { Plus, Minus } from "lucide-react";

import Section from "./Section";

import {
  github,
  stories,
  type Project,
} from "../content";

type ProjectArticleProps = {
  project: Project;
};

function ProjectArticle({
  project,
}: ProjectArticleProps) {
  return (
    <details className="group border-b">
      <summary
        className="
          grid list-none
          grid-cols-[1fr_auto]
          items-center gap-3 py-6
          hover:text-accent
          md:grid-cols-[46%_1fr_auto]
        "
      >
        <div>
          <small>{project.tag}</small>

          <h4>{project.name}</h4>
        </div>

        <em className="block font-serif text-xl">
          {project.subtitle}
        </em>

        <Plus
          className="
            col-start-2 row-start-1
            group-open:hidden
            md:col-start-3
          "
        />

        <Minus
          className="
            col-start-2 row-start-1
            hidden group-open:block
            md:col-start-3
          "
        />
      </summary>

      <div
        className="
          grid gap-5 pb-6
          md:grid-cols-2
          [&_a]:text-accent
          [&_a]:underline
        "
      >
        <p>{project.text}</p>

        <p>
          {project.detail}{" "}

          {project.repo && (
            <a
              href={`${github}/${project.repo}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
          )}
        </p>
      </div>
    </details>
  );
}

export default function Projects() {
  return (
    <Section
      id="Projects"
      title="Selected Projects"
    >
      {stories.map((project) => (
        <ProjectArticle
          key={project.name}
          project={project}
        />
      ))}
    </Section>
  );
}