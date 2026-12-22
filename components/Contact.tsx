'use client';

import { useReveal } from '@/lib/hooks';
import { SITE, asset } from '@/content/site';
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

export default function Contact() {
  const ref = useReveal<HTMLElement>();

  return (
    <>
      <section
        id="contact"
        ref={ref}
        aria-labelledby="contact-heading"
        className="reveal mx-auto max-w-6xl px-6 py-24 text-center"
      >
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading" className="mb-5 mt-2 font-display text-3xl font-semibold text-text">
          Let&apos;s talk
        </h2>

        <p className="mx-auto max-w-xl text-lg leading-7 text-body">
          I&apos;m looking for roles in mechatronics, robotics, embedded and hardware engineering. The
          fastest way to reach me is email.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${SITE.personalEmail}`}
            className="inline-flex items-center gap-2 rounded-badge bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
          >
            <MailIcon size={16} /> {SITE.personalEmail}
          </a>
          <a
            href={asset(SITE.resumePdf)}
            download
            className="inline-flex items-center gap-2 rounded-badge border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
          >
            <DownloadIcon /> Download resume
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-6">
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            <GithubIcon size={16} /> GitHub
          </a>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} {SITE.name} · Built with Next.js and Tailwind CSS
      </footer>
    </>
  );
}
