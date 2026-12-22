'use client';

import { useState } from 'react';
import { BASE, SITE, asset } from '@/content/site';
import { DownloadIcon } from '@/components/Icons';

const DOCS = {
  resume: { label: 'Resume', file: SITE.resumePdf },
  portfolio: { label: 'Portfolio', file: SITE.portfolioPdf },
} as const;

type DocKey = keyof typeof DOCS;

export default function ResumePage() {
  const [active, setActive] = useState<DocKey>('resume');
  const src = asset(DOCS[active].file);

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
        <a href={`${BASE}/`} className="font-display text-sm font-semibold text-text transition-colors hover:text-accent">
          ← {SITE.name}
        </a>

        <div className="flex gap-2" role="tablist" aria-label="Document">
          {(Object.keys(DOCS) as DocKey[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active === key}
              onClick={() => setActive(key)}
              className={`rounded-badge px-4 py-1.5 text-sm font-medium transition-colors ${
                active === key
                  ? 'bg-accent text-accent-ink'
                  : 'border border-border text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {DOCS[key].label}
            </button>
          ))}
        </div>

        <a
          href={src}
          download
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          <DownloadIcon /> Download
        </a>
      </header>

      {/* Phones (especially iOS) render embedded PDFs poorly, so offer a direct link there. */}
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center md:hidden">
        <p className="text-body">PDFs read best in your phone&apos;s viewer.</p>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-badge bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink"
        >
          Open {DOCS[active].label.toLowerCase()} (PDF)
        </a>
      </div>

      <iframe
        key={src}
        src={src}
        title={DOCS[active].label}
        className="hidden w-full flex-1 md:block"
        style={{ minHeight: 'calc(100vh - 60px)', border: 'none' }}
      />
    </div>
  );
}
