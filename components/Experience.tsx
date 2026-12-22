'use client';

import { useReveal } from '@/lib/hooks';
import { EXPERIENCE, type Role } from '@/content/experience';

function Logo({ role }: { role: Role }) {
  const box = (
    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-accent">
      {role.logo ? (
        <img src={role.logo} alt="" className="h-8 w-8 object-contain" loading="lazy" />
      ) : (
        <span className="font-mono text-sm font-semibold text-muted" aria-hidden="true">
          {role.company.slice(0, 2)}
        </span>
      )}
    </div>
  );
  return role.url ? (
    <a href={role.url} target="_blank" rel="noopener noreferrer" aria-label={`${role.company} website`}>
      {box}
    </a>
  ) : (
    box
  );
}

export default function Experience() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className="reveal mx-auto max-w-6xl px-6 py-20"
    >
      <p className="eyebrow">Experience</p>
      <h2 id="experience-heading" className="mb-12 mt-2 font-display text-3xl font-semibold text-text">
        Where I&apos;ve worked
      </h2>

      <ol className="relative ml-6 border-l border-border">
        {EXPERIENCE.map((role, i) => (
          <li
            key={role.company + role.date}
            className={`flex items-start gap-5 ${i < EXPERIENCE.length - 1 ? 'mb-14' : ''}`}
          >
            <div className="-ml-6 shrink-0">
              <Logo role={role} />
            </div>

            <article className="min-w-0 flex-1 pt-1">
              <header>
                <div className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <h3 className="text-lg font-semibold text-text">{role.company}</h3>
                  {role.current && (
                    <span className="rounded-full border border-accent px-2 py-0.5 text-[11px] font-medium text-accent">
                      Current
                    </span>
                  )}
                  {role.upcoming && (
                    <span className="rounded-full border border-accent px-2 py-0.5 text-[11px] font-medium text-accent">
                      Incoming
                    </span>
                  )}
                  {role.team && <span className="text-xs text-muted">{role.team}</span>}
                </div>
                <div className="mb-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-mono text-sm" style={{ color: role.accent }}>
                    {role.role}
                  </span>
                  <span className="text-[13px] text-muted">
                    {role.date} · {role.duration}
                    {role.location ? ` · ${role.location}` : ''}
                  </span>
                </div>
              </header>

              <p className="max-w-3xl text-base leading-7 text-body">{role.summary}</p>

              {role.highlights && role.highlights.length > 0 && (
                <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-[15px] leading-6 text-body marker:text-muted">
                  {role.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}

              {role.tech && role.tech.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {role.tech.map((t) => (
                    <li key={t} className="badge">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
