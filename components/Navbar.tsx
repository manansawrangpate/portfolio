'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BASE, SITE } from '@/content/site';
import { GithubIcon, LinkedinIcon, YoutubeIcon, MenuIcon } from './Icons';

const SECTIONS = ['home', 'projects', 'experience', 'contact'];

const SOCIALS = [
  { label: 'GitHub', href: SITE.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: SITE.linkedin, Icon: LinkedinIcon },
  { label: 'YouTube', href: SITE.youtube, Icon: YoutubeIcon },
];

const HASH_LINKS = [
  { label: 'Projects', href: `${BASE}/#projects`, section: 'projects' },
  { label: 'Experience', href: `${BASE}/#experience`, section: 'experience' },
  { label: 'Contact', href: `${BASE}/#contact`, section: 'contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const onAboutPage = !!pathname?.includes('/about');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (onAboutPage) return;
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [onAboutPage]);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const linkClass = (active: boolean) =>
    `relative font-mono text-sm transition-colors duration-200 ${
      active ? 'text-accent' : 'text-muted hover:text-accent'
    }`;

  const Underline = () => (
    <span className="absolute -bottom-1 left-0 right-0 h-px rounded-full bg-accent" />
  );

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        solid
          ? 'border-b border-border bg-[rgba(15,17,21,0.85)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-badge bg-accent px-3 py-2 text-sm font-semibold text-accent-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href={`${BASE}/`}
          className="font-display text-base font-semibold text-text transition-colors hover:text-accent"
        >
          {SITE.name}
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {HASH_LINKS.map((link) => {
              const active = !onAboutPage && activeSection === link.section;
              return (
                <li key={link.href}>
                  <a href={link.href} className={linkClass(active)} aria-current={active ? 'true' : undefined}>
                    {link.label}
                    {active && <Underline />}
                  </a>
                </li>
              );
            })}
            <li>
              <Link href="/about/" className={linkClass(onAboutPage)} aria-current={onAboutPage ? 'page' : undefined}>
                About
                {onAboutPage && <Underline />}
              </Link>
            </li>
            <li>
              <Link
                href="/resume/"
                className="rounded-badge border border-border px-3 py-1.5 font-mono text-sm text-text transition-colors hover:border-accent hover:text-accent"
              >
                Resume
              </Link>
            </li>
          </ul>

          <div className="hidden items-center gap-4 sm:flex">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted transition-colors hover:text-accent"
              >
                <Icon />
              </a>
            ))}
          </div>

          <button
            type="button"
            className="text-text md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-border px-6 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {HASH_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 font-mono text-base text-text hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/about/" onClick={() => setMenuOpen(false)} className="block py-2 font-mono text-base text-text hover:text-accent">
                About
              </Link>
            </li>
            <li>
              <Link href="/resume/" onClick={() => setMenuOpen(false)} className="block py-2 font-mono text-base text-text hover:text-accent">
                Resume
              </Link>
            </li>
          </ul>
          <div className="mt-4 flex gap-5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-muted hover:text-accent">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
