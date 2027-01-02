# Instructions for agents

## Shipping changes

- **Always push all completed changes directly to the `main` branch.** Do not open pull requests or leave finished work on other branches.
- **Run `npm test` before pushing.** It must pass.
- **Write commit messages as [Conventional Commits](https://www.conventionalcommits.org/).** semantic-release reads them to publish the release other repos install: `fix:` is a patch, `feat:` a minor version, and `BREAKING CHANGE:` in the body a major one. Never create version tags or edit the version in `package.json` by hand.
- After pushing, confirm that the release workflow passed (`gh run watch`). If it failed, fix it and push again.
- Set the commit email to the GitHub noreply address, never a personal one.

## The project

A CSS package with no build step. Other repos install it from its Git tags, and GitHub Pages serves `index.html` from `main`.

| File | Role |
| --- | --- |
| `tokens.css` | Every color. The only place a hex value may appear |
| `fonts.css`, `fonts/` | Mona Sans |
| `base.css` | Zero-specificity page defaults |
| `krugou.css` | Entry for plain CSS |
| `tailwind.css` | Entry for Tailwind v4 |
| `tailwind-preset.cjs` | Preset for Tailwind v3 |
| `GUIDELINES.md` | Design rules shared with other repos |
| `index.html` | Demo |

## Rules to keep

- Renaming or removing a variable, role, shade or file is a breaking change for every repo that uses the package.
- A new role goes in all three theme blocks of `tokens.css`, both Tailwind files and the table in `GUIDELINES.md`.
- Keep `base.css` selectors inside `:where()`, so projects can override them.
- Follow `GUIDELINES.md` in the demo.

## Protecting the published build (shared with every repo that deploys a site)

The repos are private but the sites are public, so the built JavaScript is hardened to make it harder to read and copy. This is not real security: the browser has to download and run the code, so never ship an API key, token or other secret in a bundle, and never rely on this to hide anything.

- **Obfuscate and domain-lock the production bundle.** In a Vite repo, a build-only plugin runs every chunk through [`javascript-obfuscator`](https://github.com/javascript-obfuscator/javascript-obfuscator) (`stringArray`, base64, name mangling) and locks it to `krugou.github.io`. On any other host the page redirects to `https://krugou.github.io/projects`, so a copied bundle is useless when rehosted.
- **Keep source maps off** (`build.sourcemap: false`). The original TypeScript is never published.
- **Keep control-flow flattening, dead-code injection and self-defending off.** They slow the runtime for little gain; `stringArray` alone is enough and safe.
- **Add a new domain to the lock list before moving a site to it**, or the page will redirect away.
- **Web Workers:** the domain lock needs `document`, which a worker does not have. In a repo with a worker (e.g. `alchemy-sort`, `ball-sort`, `dev-scratchpad`, `ditherlab`), obfuscate without `domainLock`, or exclude the worker chunk, then open the site once to confirm the worker still runs.
- After adding it, build and open the site once: obfuscation can break code that reflects on function or class names, uses `eval`, or runs in a worker.
