# accuser.dev

The source of [accuser.dev](https://accuser.dev), Matthew Gibbons's portfolio.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`. In the repository
settings, **Pages → Build and deployment → Source** must be **GitHub Actions**.

## Working on it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds to dist/
```

## Adding a project

Add a Markdown file to `src/content/work/`. Its front matter is checked against
the schema in `src/content.config.ts`; set `featured: true` to show it as a card
on the home page, and `order` to place it. The body becomes the case study at
`/work/<file-name>/`.

## Other paths

- `/bynk/` redirects to [The Bynk Book](https://bynk-lang.org/book/), which used
  to be served here.
- `public/CNAME` keeps the custom domain.
