# TODO

Ideas for later, roughly in order of value.

- [ ] **Om page** – write a real paragraph about the author; maybe a photo or a yak/elk illustration.
- [ ] **Cover images** – optional `cover` field per post, shown on the homepage and as the social-sharing preview (`og:image`).
- [ ] **RSS feed** – via `@astrojs/rss`, linked in the footer.
- [ ] **Tag pages** – `/tags/<tag>/` listing posts with that tag; make tags clickable.
- [ ] **Dark/light toggle** – manual switch (currently follows the device setting).
- [ ] **Reading touches** – progress bar on posts, "Næste indlæg" link at the bottom.
- [ ] **Upgrade Astro 4 → 7** – do it as its own task on a branch. Breaking changes to expect:
  content collections move to the Content Layer API (`src/content.config.ts`, `glob()` loader,
  `post.id` instead of `post.slug`, `render(post)` instead of `post.render()`), and
  `@astrojs/tailwind` is replaced by Tailwind v4 via `@tailwindcss/vite`. Verify the build and the
  `/yakogelg/` base path before merging.
- [ ] **GitHub Actions** – bump `actions/checkout`, `setup-node`, `upload-pages-artifact` to versions
  that run on Node 24 (removes the deprecation warning).
