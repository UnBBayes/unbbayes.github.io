# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 📰 News posts

Posts live in `src/content/news/`, one Markdown file each, with their pictures under
`public/news/<post-id>/`. Most are release announcements, rendered from the templates in
UnBBayes/unbbayes (`tools/release/announce/templates/`); edit the template, not the rendered file.

- **Every post has a picture** (Rommel, 2026-12-12): `image` (a path under `/news/`) and `imageAlt` are
  required in the front matter, drafts included. The build fails without them, and `npm test` checks that the
  image file exists.
- `draft: true` keeps a post off the site and out of the RSS feed until it is published.



Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
