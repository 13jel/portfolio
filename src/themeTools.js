// Everything is built from three colors: background, text and accent.
export const PRESETS = [
  { name: "Original", theme: null },
  { name: "Ocean", theme: { bg: "#0b1620", text: "#e6f1f7", accent: "#4cc2e0" } },
  { name: "Forest", theme: { bg: "#10180f", text: "#eaf1e4", accent: "#8fce6a" } },
  { name: "Berry", theme: { bg: "#1b0f1a", text: "#f7e9f3", accent: "#f08ac0" } },
  { name: "Paper", theme: { bg: "#faf6ee", text: "#2a2420", accent: "#8f3f0a" } },
  { name: "Mint", theme: { bg: "#f1f8f5", text: "#14302a", accent: "#00604f" } },
];

export const FONTS = {
  original: { label: "Original", value: null },
  sans: { label: "Sans serif", value: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" },
  serif: { label: "Classic serif", value: "Georgia, 'Times New Roman', serif" },
  mono: { label: "Monospace", value: "ui-monospace, Consolas, Menlo, monospace" },
};

const VARIABLES = ["--bg", "--bg-soft", "--surface", "--line", "--text", "--text-dim", "--accent", "--accent-soft"];

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// mix("#000000", "#ffffff", 0.1) = 90 % black and 10 % white
function mix(a, b, amount) {
  const other = toRgb(b);
  return "#" + toRgb(a)
    .map((value, i) => Math.round(value + (other[i] - value) * amount).toString(16).padStart(2, "0"))
    .join("");
}

function buildColors({ bg, text, accent }) {
  return {
    "--bg": bg,
    "--bg-soft": mix(bg, text, 0.03),
    "--surface": mix(bg, text, 0.06),
    "--line": mix(bg, text, 0.18),
    "--text": text,
    "--text-dim": mix(text, bg, 0.28),
    "--accent": accent,
    "--accent-soft": mix(accent, bg, 0.1),
  };
}

export function applyTheme(theme) {
  const root = document.documentElement.style;
  VARIABLES.forEach((name) => root.removeProperty(name));
  root.removeProperty("--serif");
  root.removeProperty("color-scheme");

  if (theme?.bg) {
    Object.entries(buildColors(theme)).forEach(([name, value]) => root.setProperty(name, value));
    root.setProperty("color-scheme", luminance(theme.bg) > 0.4 ? "light" : "dark");
  }
  const font = FONTS[theme?.font]?.value;
  if (font) root.setProperty("--serif", font);
}

// Reads the colors from index.css, so the color pickers can start from the original look.
export function readCurrentColors() {
  const style = getComputedStyle(document.documentElement);
  const read = (name, fallback) => {
    const value = style.getPropertyValue(name).trim();
    if (/^#[0-9a-f]{6}$/i.test(value)) return value.toLowerCase();
    if (/^#[0-9a-f]{3}$/i.test(value)) return "#" + [...value.slice(1)].map((c) => c + c).join("").toLowerCase();
    return fallback;
  };
  return {
    bg: read("--bg", "#14110e"),
    text: read("--text", "#efe6da"),
    accent: read("--accent", "#f0a830"),
  };
}

function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// WCAG AA asks for at least 4.5:1 for normal text.
export function findContrastProblems(theme) {
  if (!theme?.bg) return [];
  const colors = buildColors(theme);
  const hard = (name) => contrast(colors[name], colors["--surface"]) < 4.5;
  return [
    (hard("--text") || hard("--text-dim")) && "The text is hard to read against the background.",
    (hard("--accent") || hard("--accent-soft")) && "The accent color is hard to read against the background.",
  ].filter(Boolean);
}