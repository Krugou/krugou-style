// Tailwind CSS v3 preset. The page must also load krugou.css for the variables.
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

// color-mix lets opacity modifiers such as bg-primary/50 work with variables.
const color = (name) =>
  `color-mix(in srgb, var(--kg-${name}) calc(<alpha-value> * 100%), transparent)`;
const ramp = (name) => Object.fromEntries(shades.map((s) => [s, color(`${name}-${s}`)]));

const roles = [
  'canvas',
  'surface',
  'raised',
  'line',
  'line-strong',
  'fg',
  'muted',
  'primary',
  'primary-hover',
  'on-primary',
  'accent',
  'ring',
  'success',
  'warning',
  'danger',
];

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      colors: {
        krugou: ramp('indigo'),
        ink: ramp('ink'),
        ...Object.fromEntries(roles.map((r) => [r, color(r)])),
      },
      fontFamily: {
        sans: ['var(--kg-font-sans)'],
        mono: ['var(--kg-font-mono)'],
      },
    },
  },
};
