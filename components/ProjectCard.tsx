'use client';

import { useEffect, useState } from 'react';
import type { Project, ProjectImage } from '@/content/projects';
import { asset } from '@/content/site';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { GithubIcon, ReportIcon } from './Icons';

function CardPhotoSlider({ images }: { images: ProjectImage[] }) {
  const [idx, setIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  // Auto-advance, but not for reduced-motion users or while hovered.
  useEffect(() => {
    if (images.length <= 1 || reducedMotion || hovered) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [images.length, reducedMotion, hovered]);

  if (!images.length) return null;

  return (
    <div
      className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-lg bg-bg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {images.map((img, i) => (
        <img
          key={img.src}
          src={asset(img.src)}
          alt={i === idx ? img.caption ?? '' : ''}
          aria-hidden={i !== idx}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            i === idx ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({
  project,
  onOpenDetails,
}: {
  project: Project;
  onOpenDetails: () => void;
}) {
  return (
    <article id={project.slug} className="group flex h-full scroll-mt-24 flex-col rounded-card border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#3a4356]">
      <CardPhotoSlider images={project.details.images} />

      <p className="font-mono text-xs text-muted">
        {project.context}
        {project.date && ` · ${project.date}`}
      </p>

      <div className="mb-2 mt-1 flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold leading-snug text-text">{project.title}</h3>
        <div className="flex shrink-0 items-center gap-3 pt-1">
          {project.report && (
            <a
              href={project.report}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}: final report`}
              className="text-muted transition-colors hover:text-accent"
            >
              <ReportIcon />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="text-muted transition-colors hover:text-accent"
            >
              <GithubIcon size={16} />
            </a>
          )}
        </div>
      </div>

      {project.results && project.results.length > 0 && (
        <dl className={`my-3 grid ${project.results.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 rounded-lg border border-border bg-surface-2 p-3`}>
          {project.results.map((r) => (
            <div key={r.label} className="min-w-0">
              <dt className="sr-only">{r.label}</dt>
              <dd className="font-mono text-lg font-semibold leading-tight text-accent">{r.value}</dd>
              <dd className="mt-0.5 text-[12px] leading-4 text-muted">{r.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <p className="mt-1 flex-1 text-[15px] leading-6 text-body">{project.description}</p>

      {/* Tools wrap instead of scrolling, so every one is readable at a glance */}
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools used">
        {project.tools.map((tool) => (
          <li key={tool} className="badge">
            {tool}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onOpenDetails}
        aria-haspopup="dialog"
        className="mt-5 self-start rounded-badge border border-border px-3 py-1.5 font-mono text-sm text-text transition-colors hover:border-accent hover:text-accent"
      >
        Read the full write-up →
      </button>
    </article>
  );
}
