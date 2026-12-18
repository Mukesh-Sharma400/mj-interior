// Design tokens, exposed to styled-components as `theme.colors`,
// `theme.shadows` and `theme.radii`, and to plain CSS (globals.css) as
// CSS variables (--color-*). Gold and espresso come from the MJ logo.

export const colors = {
  gold: "#c9a84c", // brand gold: buttons, accents, large text
  goldBright: "#dcbe6a", // gold on dark backgrounds
  goldDeep: "#8a6a22", // gold for small text on light backgrounds (passes AA)
  goldSoft: "#f4ecd8", // icon chips, tags
  ink: "#1c1612", // headings, dark sections, footer
  inkSoft: "#2b231d", // cards on dark sections
  text: "#3a322b", // body text
  muted: "#6b6259", // secondary text
  paper: "#faf7f1", // page background
  paperDeep: "#f1ebdf", // alternate section background
  surface: "#ffffff", // cards
  line: "#e6dfd2", // borders on light backgrounds
  lineDark: "rgba(250, 247, 241, 0.14)", // borders on dark backgrounds
  onDark: "#faf7f1", // text on dark backgrounds
  onDarkMuted: "rgba(250, 247, 241, 0.7)",
  overlay: "rgba(28, 22, 18, 0.6)", // behind popups
  star: "#e0b43c", // testimonial rating stars
  whatsapp: "#1fa855",
};

export const shadows = {
  sm: "0 1px 2px rgba(28, 22, 18, 0.06), 0 1px 3px rgba(28, 22, 18, 0.08)",
  md: "0 10px 28px -12px rgba(28, 22, 18, 0.22)",
  lg: "0 28px 56px -20px rgba(28, 22, 18, 0.38)",
  focus: "0 0 0 3px rgba(201, 168, 76, 0.35)",
};

export const radii = {
  sm: "10px",
  md: "14px",
  lg: "22px",
  xl: "30px",
  pill: "999px",
};

// camelCase token name -> --color-kebab-case CSS variable
export const cssVariables = Object.entries(colors)
  .map(
    ([name, value]) =>
      `--color-${name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}: ${value};`,
  )
  .join("\n");
