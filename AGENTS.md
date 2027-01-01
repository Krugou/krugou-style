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
| `base.css` | Zero-specificity page defaults and `.kg-tiles` |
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
