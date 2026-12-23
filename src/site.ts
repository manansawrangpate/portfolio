// Name, headline and links used across the site.
export const site = {
  name: 'Manan Sawrangpate',
  headline: 'Robotics engineering student',
  description:
    'Robotics Engineering student at the University of Toronto. I test electronics, find out why they fail, and prove the fix.',
  email: 'manansawrangpate1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manansawrangpate/',
  github: 'https://github.com/manansawrangpate',
  resume: 'resume.pdf',
};

/** Prefix a root-relative path with the configured base. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
