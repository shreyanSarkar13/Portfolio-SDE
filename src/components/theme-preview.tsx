"use client";
import { useState, useEffect } from "react";
import { Copy, Pause, Play, RotateCcw, Minus, Waves } from "lucide-react";
import { defaults } from "@/theme";
import { Mesh } from "./mesh";

const sliders = [
  ["speed", "Animation speed", 0.1, 3, 0.1, "×"],
  ["movement", "Gradient movement", 0, 100, 1, "%"],
  ["grain", "Grain intensity", 0, 20, 1, "%"],
] as const;

export function ThemePreview({ children }: { children: React.ReactNode }) {
  const [settings, set] = useState(defaults);
  const [open, show] = useState(false);
  const [paused, pause] = useState(true);
  const [status, notify] = useState("");
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => pause(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    function hide(e: KeyboardEvent) {
      if (e.key === "Escape") show(false);
      if (
        e.shiftKey &&
        e.code === "KeyG" &&
        !e.repeat &&
        !(e.target instanceof HTMLTextAreaElement)
      )
        show((v) => !v);
    }
    window.addEventListener("keydown", hide);
    return () => window.removeEventListener("keydown", hide);
  }, []);
  const summary =
    sliders
      .map(([key, label, , , , unit]) => label + " " + settings[key] + unit)
      .join(", ") +
    ", grain " +
    (settings.texture ? "on" : "off");
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      notify("Copied");
    } catch {
      notify("Select to copy");
    }
  }
  function update(values: Partial<typeof defaults>) {
    notify("");
    set({ ...settings, ...values });
  }
  return (
    <main>
      <Mesh
        {...settings}
        grain={settings.texture ? settings.grain : 0}
        paused={paused}
      />
      {children}
      <aside aria-label="Background controls">
        {open ? (
          <div className="panel">
            <div className="row heading">
              <Waves size={22} />
              Mesh gradient
              <button
                className="ml-auto"
                aria-label={paused ? "Play" : "Pause"}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play /> : <Pause />}
              </button>
              <button
                aria-label="Hide controls"
                title="Hide controls (Esc)"
                onClick={() => show(false)}
              >
                <Minus />
              </button>
            </div>
            {sliders.map(([key, label, min, max, step, unit]) => (
              <label key={key}>
                <span className="row">
                  {label}
                  <output className="ml-auto font-mono">
                    {key === "speed"
                      ? settings.speed.toFixed(1)
                      : settings[key]}
                    {unit}
                  </output>
                </span>
                <input
                  type="range"
                  aria-label={label}
                  min={min}
                  max={max}
                  step={step}
                  value={settings[key]}
                  onChange={(e) =>
                    update({
                      [key]: +e.target.value,
                      ...(key === "grain" ? { texture: true } : {}),
                    })
                  }
                />
              </label>
            ))}
            <div className="row texture">
              Grain overlay
              <button
                aria-label="Grain overlay"
                role="switch"
                aria-checked={settings.texture}
                onClick={() => update({ texture: !settings.texture })}
              >
                <span />
                {settings.texture ? "On" : "Off"}
              </button>
            </div>
            <div className="row">
              <button className="grow" onClick={copy}>
                <Copy />
                <span aria-live="polite">{status || "Copy settings"}</span>
              </button>
              <button
                aria-label="Reset settings"
                title="Reset settings"
                onClick={() => update(defaults)}
              >
                <RotateCcw />
              </button>
            </div>
            {status === "Select to copy" && (
              <textarea
                readOnly
                aria-label="Settings"
                onFocus={(e) => e.target.select()}
                value={summary}
              />
            )}
          </div>
        ) : null}
      </aside>
    </main>
  );
}
