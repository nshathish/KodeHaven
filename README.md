# Kode Haven

A local [Astro](https://astro.build) site that turns Facebook group post links into a [daily.dev](https://daily.dev)-style card feed. Cards are grouped by category, and you can filter by tag or search on the page.

This project is portable: copy the folder to your PC, install dependencies, and run it. There is no login.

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

- **Random order**: the posts are shuffled each time the homepage loads. The order stays the same while filtering, searching, and moving between pages.

- **Pages** show 18 posts at a time. Use the controls below the feed to move between pages; changing a filter or the search returns to page 1.

- **Sidebar menus** on the left list categories and origins with their counts.
- **Popular tags** show the 12 most-used tags. Search all tags in the sidebar to find less common ones. Multiple tags are combined (a card must have all selected tags).
- **Search** filters by title, snippet, group, category, and tags, in the browser. No server is required for filtering.
- **Open post** opens the original Facebook URL in a new tab.

Facebook sometimes blocks preview images when they are loaded from localhost. Cards without an image, or whose image fails to load, show a simple letter fallback instead.

## Visitor counter

The site shows a site-wide visitor count in the footer of the homepage and individual blog articles. `functions/api/visits.js` is a Cloudflare Pages Function that stores the total in the key `total` of a KV namespace bound as `VISITS`. GET reads the count, and POST counts each browser once every 24 hours using the `kh_visit` cookie. Obvious bots are not counted.

KV increments are not atomic, so simultaneous visits can rarely cause a lost count. This is acceptable for this site.

Configure the binding in the Cloudflare dashboard rather than in a Wrangler configuration file, so the existing dashboard settings remain in control:

1. In the Cloudflare dashboard, open **Workers KV** (under **Storage & databases**) and create a namespace, for example `kode-haven-visits`. Optionally create a second namespace, `kode-haven-visits-preview`, to keep preview visits separate.
2. Go to **Workers & Pages**, select the **kode-haven** Pages project, and open **Settings > Bindings > Add > KV namespace**.
3. For **Production**, set the variable name to `VISITS` and select the production namespace. Save.
4. Repeat for **Preview**, using the same variable name `VISITS`. Use the preview namespace if you created one.
5. Save the bindings and redeploy the project. Either retry the latest deployment under **Deployments** or push a new commit.
6. Open `https://kode-haven.pages.dev/api/visits` to check that it returns JSON such as `{"count":0}` (GET does not increase the count).

The counter stays hidden during `astro dev` and `astro preview`, which don't run Pages Functions, and whenever the counter is unavailable.

## Project layout

```
KodeHaven/
  package.json
  astro.config.mjs
  src/data/posts.json      ← add new links here
  src/pages/index.astro
  src/components/Card.astro
  src/styles/global.css
  functions/api/visits.js  ← Cloudflare Pages visitor counter
  scripts/add-post.mjs
  public/                  ← static images and the favicon
```

This is a plain Astro + CSS project. There is no UI component library to install.
