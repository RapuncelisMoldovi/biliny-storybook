# CI and deployment

GitHub blocks a push that creates or edits `.github/workflows/*` unless the token carries the
`workflow` scope. The authenticated account used to create this repository has `repo`, `gist` and
`read:org`, not `workflow`, so the workflows live here as templates.

## Enabling CI

```bash
gh auth refresh -s workflow
mkdir -p .github/workflows
cp docs/ci/ci.yml .github/workflows/ci.yml
git add .github/workflows/ci.yml && git commit -m "ci: run checks, typecheck, tests and the build" && git push
```

`ci.yml` runs `npm ci`, the four checks, `tsc --noEmit`, Vitest and a production Storybook build on
every push and pull request.

## How the site is published today

The gallery is deployed from the `gh-pages` branch, built locally and pushed as a static snapshot:

```bash
npm run build-storybook
# copy storybook-static/ to a clean clone, commit, push to gh-pages
```

GitHub Pages serves <https://rapuncelismoldovi.github.io/biliny-storybook/>.

The build uses a relative asset base, so the same artifact works at a domain root and under a
repository subpath.

## Optional: Actions deployment

`docs/ci/deploy-pages.yml` builds and deploys through `actions/deploy-pages`. It needs the workflow
scope above and Pages switched to the "GitHub Actions" source. Do not enable both this and the
`gh-pages` branch source at the same time.
