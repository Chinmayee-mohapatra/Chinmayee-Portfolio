import React from "react";
import projectData from "../utils/projects.json";

const Portfolio = () => {
  return (
    <>
      <h2 id="projects-title" className="section-title">
        Projects
      </h2>
      <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {projectData?.map((project) => (
          <li key={project.projectName}>
            <a
              href={project.projectLink}
              target="_blank"
              rel="noreferrer"
              className="group block text-ink hover:no-underline"
            >
              <img
                src={project.projectImage}
                alt={`Screenshot of ${project.projectName}`}
                loading="lazy"
                className="aspect-video w-full rounded-md border border-line object-cover object-top"
              />
              <p className="mt-4 font-medium group-hover:text-cobalt">
                {project.projectName}
              </p>
              <p className="text-sm text-slate">View project</p>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Portfolio;
