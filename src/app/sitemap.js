export default async function sitemap() {
  if (!process.env.SITE_URL) return [];

  return [{ url: process.env.SITE_URL, lastModified: new Date().toISOString() }];
}
