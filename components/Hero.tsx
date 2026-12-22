import Link from 'next/link';
import { SITE, asset } from '@/content/site';
import { GithubIcon, LinkedinIcon, MailIcon, DownloadIcon } from './Icons';

export default function Hero() {
  const contacts = [
    { label: 'Email', href: `mailto:${SITE.schoolEmail}`, text: SITE.schoolEmail, Icon: MailIcon, external: false },
    { label: 'LinkedIn', href: SITE.linkedin, text: 'in/manansawrangpate', Icon: LinkedinIcon, external: true },
    { label: 'GitHub', href: SITE.github, text: 'manansawrangpate', Icon: GithubIcon, external: true },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center justify-center px-4 pb-16 pt-28 sm:px-6"
    >
      {/* Background photo, decorative */}
      <img
        src={asset('toronto-at-dusk.jpg')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Gradient overlay keeps text readable and blends into the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-[var(--bg)]" />

      <div
        className="fade-in relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 md:flex-row"
        style={{
          background: 'rgba(23, 26, 33, 0.88)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          animationDelay: '0.1s',
        }}
      >
        {/* Photo */}
        <div className="flex items-center justify-center p-8 pb-2 md:w-5/12 md:border-r md:border-white/10 md:pb-8">
          <div className="h-36 w-36 overflow-hidden rounded-full border-2 border-accent sm:h-48 sm:w-48">
            <img
              src={asset('headshot.jpg')}
              alt="Portrait of Manan Sawrangpate"
              width={192}
              height={192}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Intro */}
        <div className="flex flex-col justify-center px-6 pb-8 pt-4 sm:px-8 md:w-7/12 md:py-10 md:pl-8 md:pr-10">
          {SITE.next && (
            <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-body">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider text-accent">{SITE.next.label}</span>
              <span>{SITE.next.detail}</span>
            </p>
          )}
          <p className="eyebrow">Hi, I&apos;m Manan</p>
          <h1
            id="hero-heading"
            className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl"
          >
            {SITE.headline}
          </h1>

          <p className="mt-4 text-base leading-7 text-body">{SITE.intro}</p>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
            {SITE.focus.map((f) => (
              <li key={f} className="badge">
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="whitespace-nowrap rounded-badge bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              See my work
            </a>
            <a
              href={asset(SITE.resumePdf)}
              download
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-badge border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <DownloadIcon /> Resume
            </a>
            <Link
              href="/about/"
              className="whitespace-nowrap rounded-badge border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              About me
            </Link>
          </div>

          <ul className="mt-6 space-y-1.5 text-sm">
            {contacts.map(({ label, href, text, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center gap-2 text-body transition-colors hover:text-accent"
                >
                  <Icon size={16} className="text-accent" />
                  <span className="sr-only">{label}: </span>
                  <span className="break-all">{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
