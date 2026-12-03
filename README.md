# Kode Haven

A local [Astro](https://astro.build) site that turns Facebook group post links into a [daily.dev](https://daily.dev)-style card feed. Cards are grouped by category, and you can filter by tag or search on the page.

This project is portable: copy the folder to your PC, install dependencies, and run it. There is no database and no login.

## Requirements

- [Node.js](https://nodejs.org/) **22.23.4 or later** (Astro 7 needs this; the current LTS is fine)
- npm, which comes with Node.js

## Windows setup

1. Copy or unzip this project to:

   `D:\MyWorkspaces\Grokbot\KodeHaven`

2. Open a terminal in that folder (PowerShell or Command Prompt):

   ```bat
   cd /d D:\MyWorkspaces\Grokbot\KodeHaven
   npm install
   npm run dev
   ```

3. Open the site at [http://localhost:4321](http://localhost:4321).

The dev server reloads when you edit `src/data/posts.json` or any source file. Press `Ctrl+C` to stop it.

To build a static site and preview it:

```bat
npm run build
npm run preview
```

The built files land in `dist/`. You do not need that folder for day-to-day use.

## Adding posts

Each card is one object in [`src/data/posts.json`](src/data/posts.json). The file is a JSON array. After a change, refresh the browser (or let the dev server reload).

### From chat

Send the Facebook post link in chat, plus a category, group name, and any title, snippet, or tags you want. Those fields can then be appended to `posts.json`.

### With the helper script

```bat
node scripts/add-post.mjs "https://www.facebook.com/groups/.../posts/..." --category Engineering --group "Example Tech Community" --title "A useful thread" --snippet "Short summary" --tags debugging,tools
```

Required flags are `--category` and `--group`. `--title`, `--snippet`, `--tags`, `--image`, and `--id` are optional.

The script tries to read Open Graph title, description, and image from the URL. Facebook group posts usually sit behind a login, so that fetch often comes back empty — that is expected. If it fails, the script still writes the entry using the flags you passed (and a placeholder title if none was given).

If the same URL is already in the file, the script stops unless you add `--force`.

You can also run it as `npm run add-post -- <url> --category ...`.

### Entry shape

```json
{
  "id": "example-1",
  "url": "https://www.facebook.com/groups/.../posts/.../",
  "group": "Example Tech Community",
  "category": "Engineering",
  "title": "Example: Why a local card feed beats scrolling the group later",
  "snippet": "Short description shown on the card.",
  "image": "/examples/card-engineering.svg",
  "tags": ["productivity", "tools"],
  "addedAt": "2026-12-01T09:30:00.000Z"
}
```

- `id` must be unique.
- `image` can be a remote URL or a file under `public/` (referenced from the site root, such as `/examples/cover.jpg`). Use `""` if there is no image.
- `addedAt` is an ISO 8601 timestamp. Dates are shown in Europe/London time.
- The seed file includes three entries whose titles start with `Example:` in two categories (`Engineering` and `Career`) so the layout is visible. Delete or replace them when you add real posts.

## How the feed works

- **Category tabs** at the top (with counts) show All, plus one tab per category.
- **Tag chips** let you narrow the grid. Multiple tags are combined (a card must have all selected tags).
- **Search** filters by title, snippet, group, category, and tags, in the browser. No server is required for filtering.
- **Open post** opens the original Facebook URL in a new tab.

Facebook sometimes blocks preview images when they are loaded from localhost. Cards without an image, or whose image fails to load, show a simple letter fallback instead.

## Project layout

```
KodeHaven/
  package.json
  astro.config.mjs
  src/data/posts.json      ← add new links here
  src/pages/index.astro
  src/components/Card.astro
  src/styles/global.css
  scripts/add-post.mjs
  public/                  ← static images and the favicon
```

This is a plain Astro + CSS project. There is no UI component library to install.
