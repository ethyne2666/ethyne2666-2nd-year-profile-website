## Build locally
```bash
npm ci
npm run build
npm run preview
```

Vite writes the production files to `dist`. `preview` serves them so you can test what will actually ship.

## Configure Vite
```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: { sourcemap: false },
});
```

## Split large pages
Load a route only when a visitor opens it.

```tsx
import { lazy, Suspense } from "react";

const Blog = lazy(() => import("./Blog"));

export const BlogRoute = () => (
  <Suspense fallback={<p>Loading…</p>}>
    <Blog />
  </Suspense>
);
```

## Environment variables
Only variables prefixed with `VITE_` reach client code, through `import.meta.env`. Anyone can read them in the browser, so they must not hold secrets.

## Configure hosting
In Vercel, select the Vite preset, set the build command to `npm run build` and the output directory to `dist`. Branch pushes create preview deployments.

## Verify before merging
| Check | Why |
| --- | --- |
| Refresh a nested route | Confirms rewrites work |
| Phone width | Catches overflow |
| Page title and description | Used in search results |
| `robots.txt` and `sitemap.xml` | Help crawlers find pages |

## Make pages findable
A single-page app sends one HTML file, so every route starts with the same title and description. For content you want in search results, generate real HTML for each URL at build time, each with its own title, description and canonical link.

```html
<title>Docker for Beginners | Ethyne</title>
<meta name="description" content="Images, containers, volumes and Compose.">
<link rel="canonical" href="https://example.com/blog/docker-for-beginners">
```

List the canonical URLs in `sitemap.xml`, submit it in Google Search Console and use descriptive, stable paths. Changing an address later means setting up a redirect.

## Watch the bundle size
The build prints the size of every chunk. If the main chunk is large, lazy-load heavy routes such as 3D scenes or charts, and remove libraries you no longer import. Test on a throttled connection, because a fast laptop on home Wi-Fi hides slow pages.

## FAQ
### Why is my asset missing in production?
Check the file name's capital letters. Production hosts are usually case-sensitive.

### Does a React app need server rendering for SEO?
Not always, but pre-rendered HTML gives crawlers the content immediately.
