'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { useReveal } from '@/lib/hooks';
import { PROJECTS, type Project } from '@/content/projects';

export default function Projects() {
  const ref = useReveal<HTMLElement>();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <>
      <section
        id="projects"
        ref={ref}
        aria-labelledby="projects-heading"
        className="reveal mx-auto max-w-6xl px-6 py-20"
      >
        <p className="eyebrow">Projects</p>
        <h2 id="projects-heading" className="mb-3 mt-2 font-display text-3xl font-semibold text-text">
          Selected projects
        </h2>
        <p className="mb-10 max-w-2xl text-body">
          Robots and hardware I&apos;ve designed, built and debugged. Open any project for the full
          write-up: the problem, what went wrong, and how I fixed it.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpenDetails={() => setActiveProject(project)}
            />
          ))}
        </div>
      </section>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </>
  );
}
