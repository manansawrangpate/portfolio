import { getCollection } from 'astro:content';

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export const getJobs = async () => (await getCollection('work')).sort(byOrder);

/** Everything with its own page, in display order: projects, then internships. Only items with a photo get a tile. */
export async function getItems() {
  const projects = (await getCollection('projects')).sort(byOrder);
  const jobs = (await getJobs()).filter((job) => job.data.page);
  return [
    ...projects.map((entry) => ({
      entry,
      path: `projects/${entry.id}/`,
      name: entry.data.title,
      kind: entry.data.kind,
      cover: entry.data.photos.at(0),
    })),
    ...jobs.map((entry) => ({
      entry,
      path: `work/${entry.id}/`,
      name: entry.data.company,
      kind: 'Internship',
      cover: entry.data.photos.find((photo) => !photo.credit),
    })),
  ];
}

export type Item = Awaited<ReturnType<typeof getItems>>[number];
