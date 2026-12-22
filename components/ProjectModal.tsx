'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project, ProjectImage } from '@/content/projects';
import { asset } from '@/content/site';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { ChevronIcon, GithubIcon } from './Icons';

function ImageCarousel({ images }: { images: ProjectImage[] }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const go = useCallback(
    (delta: number) => {
      setIdx((i) => (i + delta + images.length) % images.length);
      setPaused(true);
    },
    [images.length]
  );

  useEffect(() => {
    if (paused || reducedMotion || images.length <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [paused, reducedMotion, images.length]);

  // Resume auto-advance 8 s after the last manual interaction.
  useEffect(() => {
    if (!paused) return;
    const t = setTimeout(() => setPaused(false), 8000);
    return () => clearTimeout(t);
  }, [paused, idx]);

  if (!images.length) return null;

  return (
    <figure
      className="mb-7"
      aria-roledescription="carousel"
      aria-label="Project photos"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
    >
      <div className="relative h-64 overflow-hidden rounded-xl bg-bg sm:h-[380px]">
        {images.map((img, i) => (
          <img
            key={img.src}
            src={asset(img.src)}
            alt={i === idx ? img.caption ?? '' : ''}
            aria-hidden={i !== idx}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
              i === idx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white/90 transition-all hover:bg-black/80 hover:text-white"
            >
              <ChevronIcon dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white/90 transition-all hover:bg-black/80 hover:text-white"
            >
              <ChevronIcon dir="right" />
            </button>
            <span
              className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-xs text-white/80"
              aria-live="polite"
            >
              {idx + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      <figcaption className="mt-3 flex flex-col items-center gap-2">
        {images[idx].caption && <span className="text-center text-sm italic text-muted">{images[idx].caption}</span>}
        {images.length > 1 && (
          <span className="flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setIdx(i);
                  setPaused(true);
                }}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-pressed={i === idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === idx ? 'w-5 bg-accent' : 'w-1.5 bg-[#4a5160]'
                }`}
              />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/** Turns "[Label]" in a paragraph into a link when Label matches a project link. */
function Paragraph({ text, links }: { text: string; links: Record<string, string> }) {
  const parts = text.split(/\[([^\]]+)\]/g);
  return (
    <p>
      {parts.map((part, j) =>
        j % 2 === 1 && links[part] ? (
          <a
            key={j}
            href={links[part]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline-offset-2 hover:underline"
          >
            {part} ↗
          </a>
        ) : j % 2 === 1 ? (
          `[${part}]`
        ) : (
          part
        )
      )}
    </p>
  );
}

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Keep keyboard focus inside the dialog.
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const { details } = project;
  const linkMap = Object.fromEntries(details.links.map((l) => [l.label, l.href]));
  const titleId = `${project.slug}-title`;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-3 py-6 sm:px-4 sm:py-16">
      <div
        className="fixed inset-0 bg-black/75"
        style={{ backdropFilter: 'blur(4px)' }}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-4xl rounded-2xl border border-border bg-surface p-5 sm:p-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-xl leading-none text-muted transition-colors hover:bg-surface-2 hover:text-text sm:right-6 sm:top-6"
        >
          ✕
        </button>

        <header className="mb-6 pr-10">
          <p className="font-mono text-xs text-muted">
            {project.context}
            {project.date && ` · ${project.date}`}
          </p>
          <h2 id={titleId} className="mt-1 font-display text-2xl font-semibold text-text sm:text-4xl">
            {project.title}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools used">
            {project.tools.map((t) => (
              <li key={t} className="badge">
                {t}
              </li>
            ))}
          </ul>
          {(project.github || details.links.length > 0) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm text-text transition-colors hover:text-accent"
                >
                  <GithubIcon size={15} /> Code ↗
                </a>
              )}
              {details.links.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-text transition-colors hover:text-accent"
                >
                  {label} ↗
                </a>
              ))}
            </div>
          )}
        </header>

        <ImageCarousel images={details.images} />

        <div className="mx-auto max-w-[70ch] space-y-4 text-base leading-7 text-body">
          {details.overview.split('\n\n').map((para, i) => (
            <Paragraph key={i} text={para} links={linkMap} />
          ))}
        </div>
      </div>
    </div>
  );
}
