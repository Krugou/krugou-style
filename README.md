# Krugou Style

An indigo tile color scheme and Mona Sans for any CSS or Tailwind project. Dark by default, with a light theme.

[Demo](https://krugou.github.io/krugou-style/?ref=github-readme) · [Design guidelines](GUIDELINES.md)

## Install

Each release is a Git tag, so npm can install it straight from GitHub:

```sh
npm install github:Krugou/krugou-style#semver:^1
```

To get a newer 1.x release later, run the same command again.

## Use it

### Plain CSS, no install

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Krugou/krugou-style@1/krugou.css">
```

```css
.card {
  background: var(--kg-surface);
  border: 1px solid var(--kg-line);
}
```

With a bundler, use `@import 'krugou-style';` instead.

### Tailwind CSS v4

```css
@import 'tailwindcss';
@import 'krugou-style/tailwind.css';
```

```html
<button class="bg-primary text-on-primary hover:bg-primary-hover">Play</button>
```

Vite bundles the fonts. The standalone Tailwind CLI does not, so copy `node_modules/krugou-style/fonts` next to the CSS file it writes.

### Tailwind CSS v3

```js
// tailwind.config.js
module.exports = {
  presets: [require('krugou-style/tailwind-preset')],
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
};
```

Also load `krugou.css`, either with the `<link>` above or by importing `krugou-style` in your JavaScript entry file.

### Only some of it

| File | Contains |
| --- | --- |
| `krugou.css` | Font, tokens and page defaults |
| `tokens.css` | Colors and font names only |
| `fonts.css` | Mona Sans only |
| `base.css` | Page defaults and `.kg-tiles`; needs `tokens.css` |

## Themes

```html
<html data-theme="auto">
```

`dark` is the default. `light` and `auto` (follows the system) are the other choices.

## Share the guidelines with another repo

Paste this into that repo's `AGENTS.md`:

```md
## Design

Follow the Krugou Style guidelines for all interface work:
`node_modules/krugou-style/GUIDELINES.md`, or
https://raw.githubusercontent.com/Krugou/krugou-style/main/GUIDELINES.md
```

## Font license

Mona Sans is by GitHub, under the [SIL Open Font License 1.1](fonts/OFL.txt).
