import { useState } from "react";
import { theme as savedTheme } from "./theme";
import { PRESETS, FONTS, applyTheme, readCurrentColors, findContrastProblems } from "./themeTools";
import "./ThemePicker.css";

// Runs once when the page loads, before anything is drawn.
applyTheme(savedTheme);

// Shown during development, or when the address ends with ?customize. Never for regular visitors.
const canCustomize =
  import.meta.env.DEV || new URLSearchParams(window.location.search).has("customize");

const COLORS = [
  ["bg", "Background"],
  ["text", "Text"],
  ["accent", "Accent"],
];

const toCode = (theme) => `export const theme = ${JSON.stringify(theme)};`;

function Picker() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(savedTheme);
  const [message, setMessage] = useState("");

  const colors = theme?.bg ? theme : readCurrentColors();
  const font = theme?.font ?? "original";
  const problems = findContrastProblems(theme);

  function update(next) {
    applyTheme(next);
    setTheme(next);
    setMessage("");
  }

  // Keeps the chosen font when the colors change.
  function choosePreset(preset) {
    const next = { ...preset.theme, ...(theme?.font && { font: theme.font }) };
    update(Object.keys(next).length > 0 ? next : null);
  }

  function chooseColor(key, value) {
    const { bg, text, accent } = colors;
    update({ bg, text, accent, [key]: value, ...(theme?.font && { font: theme.font }) });
  }

  function chooseFont(value) {
    const next = { ...theme };
    delete next.font;
    if (value !== "original") next.font = value;
    update(Object.keys(next).length > 0 ? next : null);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(toCode(theme));
      setMessage("Copied! Paste it into src/theme.js.");
    } catch {
      setMessage("Could not copy. Select the code and copy it yourself.");
    }
  }

  const isActive = (preset) =>
    preset.theme
      ? COLORS.every(([key]) => theme?.[key] === preset.theme[key])
      : !theme?.bg;

  return (
    <aside className="tp" aria-label="Customize theme">
      {open && (
        <div className="tp-panel" id="theme-panel">
          <fieldset>
            <legend>Color themes</legend>
            <div className="tp-presets">
              {PRESETS.map((preset) => (
                <button key={preset.name} type="button" aria-pressed={isActive(preset)} onClick={() => choosePreset(preset)}>
                  {preset.theme && (
                    <span className="tp-dot" style={{ background: `linear-gradient(135deg, ${preset.theme.bg} 50%, ${preset.theme.accent} 50%)` }} />
                  )}
                  {preset.name}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Your own colors</legend>
            <div className="tp-colors">
              {COLORS.map(([key, label]) => (
                <label key={key}>
                  <input type="color" value={colors[key]} onChange={(e) => chooseColor(key, e.target.value)} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="tp-font">
            Heading font
            <select value={font} onChange={(e) => chooseFont(e.target.value)}>
              {Object.entries(FONTS).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>

          <div role="status">
            {problems.map((problem) => <p key={problem} className="tp-warning">⚠ {problem}</p>)}
          </div>

          <code className="tp-code">{toCode(theme)}</code>
          <button type="button" className="tp-copy" onClick={copy}>Copy theme</button>
          <p className="tp-message" role="status">{message}</p>
        </div>
      )}
      <button type="button" className="tp-toggle" aria-expanded={open} aria-controls="theme-panel" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Customize"}
      </button>
    </aside>
  );
}

export default function ThemePicker() {
  return canCustomize ? <Picker /> : null;
}