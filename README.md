# ja0n.github.io

A Windows 98 desktop that happens to be a personal site. React, Vite, TanStack Router and 98.css.

## Run

```
npm install
npm run dev
npm test
```

## Edit

- Bio, resume, interests, contact: `src/content/*.md`
- Projects: `src/content/projects.ts`
- Blog: add `src/blog/posts/my-post.md` with `title`, `date`, `excerpt` and `tags` in the frontmatter. The file name becomes the URL, `/posts/my-post`. Do not repeat the title as a heading.
- Windows: `src/windows.ts`. After adding or renaming a file in `src/routes`, run `npx tsr generate`.

## Deploy

Pushing to `master` publishes through GitHub Actions. In the repository, Settings > Pages > Source must be "GitHub Actions". The deploy fails while any `TODO` is left in `src/content`.

## References

- https://expensive.toys/blog/black-pixel-masking
- https://jdan.github.io/98.css/
- https://github.com/sirxemic/jquery.ripples
