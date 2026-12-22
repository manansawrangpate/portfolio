import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import About from '@/components/About';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Manan Sawrangpate: background, interests outside engineering, and skills.',
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative">
        <About />
      </main>
    </>
  );
}
