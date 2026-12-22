import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume & Portfolio',
  description: 'Resume and project portfolio of Manan Sawrangpate (PDF).',
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
