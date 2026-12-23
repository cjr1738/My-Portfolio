# Developer Portfolio

A space-inspired, single-page portfolio built with Next.js. The experience
listed is four years; the name, skills, projects, and work history are examples
and should be replaced before publishing.

## Customize

Edit [`src/data/portfolio.ts`](./src/data/portfolio.ts) to add your name,
skills, experience, projects, project URLs, email, and social links. Project,
contact, and social links only appear after you provide them. Set `isExample` to
`false` once you have replaced the sample content. Update the introductory copy
and metadata in [`src/app/(site)/page.tsx`](./src/app/(site)/page.tsx) as needed.

The site uses scroll reveals and honors the visitor's reduced-motion setting.
Older template pages redirect to relevant portfolio sections.

## Development and deployment

Use Node.js 20 or later:

```sh
npm install
npm run dev
npm run build
```

Set `SITE_URL` to the deployed site's absolute URL to enable the sitemap. The
default `npm run build` command can be used on Vercel.
