## Prepare the project
Make sure a clean install builds before connecting anything.

```bash
npm ci
npm run build
npm run preview
```

## Push to GitHub
```bash
git switch -c feature/new-page
git add .
git commit -m "Add new page"
git push -u origin feature/new-page
```

Keep secrets in `.env.local` and list it in `.gitignore`. Variables that start with `VITE_` are bundled into the browser code, so never put private keys in them.

## Connect the repository
Import the repository in Vercel and check these settings.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

## Review a preview
Every pushed branch gets its own preview URL. Open nested routes directly, refresh them, and check a phone-sized screen before merging.

## Make nested routes work
A single-page app needs unknown paths to return `index.html`.

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## Check every pull request
```yaml
name: build
on: pull_request
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
```

## Connect a domain
Add the domain in the project settings and create the DNS records Vercel shows. Pick one preferred hostname, with or without `www`, and redirect the other to it so search engines index one version.

## Roll back a bad release
A deployment is only safe if you can undo it. Vercel keeps earlier deployments, so you can promote a known good one from the dashboard while you investigate. Fix the source as well, so the next push does not bring the problem back.

```bash
git switch main
git pull
git switch -c fix/revert-new-page
git revert -m 1 <merge-commit-sha>
git push -u origin fix/revert-new-page
```

`git revert` adds a new commit that undoes a change. It keeps history intact, unlike a force push. The `-m 1` option is needed only when reverting a merge commit.

## Troubleshoot a failed build
Read the first error in the build log, not the last line. The usual causes are a missing environment variable, a file name whose capital letters differ from the import, a different Node.js version, or a dependency installed on your machine but never added to `package.json`. Reproduce it locally with a clean `npm ci` before changing settings at random.

## FAQ
### Why does a page show 404 only after refresh?
The host is looking for a real file at that path. Add a rewrite to `index.html`.

### Does merging deploy automatically?
Yes, when the merge target is the project's production branch.
