(() => {
  const storageKey = "studyhub-design-settings";
  const legacyThemeKey = "studyhub-theme";
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const defaults = {
    preset: "math",
    mode: "light",
    accent: "#3B5BDB",
    intensity: 50,
    surfaceTone: "light",
    radius: 22,
    fontScale: 1
  };
  const presets = {
    math: { ...defaults },
    night: { preset: "night", mode: "dark", accent: "#8B9CF5", intensity: 55, surfaceTone: "dark", radius: 22, fontScale: 1 },
    nature: { preset: "nature", mode: "light", accent: "#2B9348", intensity: 54, surfaceTone: "cream", radius: 24, fontScale: 1 },
    creative: { preset: "creative", mode: "light", accent: "#E85D75", intensity: 82, surfaceTone: "light", radius: 28, fontScale: 1.05 },
    contrast: { preset: "contrast", mode: "light", accent: "#004EEB", intensity: 100, surfaceTone: "contrast", radius: 10, fontScale: 1.05 }
  };
  const tones = {
    light: { main: "#F8FAFC", surface: "#FFFFFF", text: "#20232D", muted: "#64748B", line: "#E2E8F0", scheme: "light" },
    cream: { main: "#FAF8F5", surface: "#FFFDF8", text: "#292720", muted: "#746F65", line: "#E8E2D8", scheme: "light" },
    gray: { main: "#F1F3F5", surface: "#FFFFFF", text: "#232629", muted: "#667085", line: "#DEE2E6", scheme: "light" },
    dark: { main: "#0F172A", surface: "#1E293B", text: "#F8FAFC", muted: "#A8B3C4", line: "#334155", scheme: "dark" },
    contrast: { main: "#FFFFFF", surface: "#FFFFFF", text: "#090909", muted: "#333333", line: "#111111", scheme: "light" }
  };
  let settings = readSettings();

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function validHex(value) {
    return typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
  }

  function normalizeSettings(value) {
    const saved = value && typeof value === "object" ? value : {};
    const surfaceTone = Object.prototype.hasOwnProperty.call(tones, saved.surfaceTone) ? saved.surfaceTone : defaults.surfaceTone;
    return {
      preset: Object.prototype.hasOwnProperty.call(presets, saved.preset) ? saved.preset : "custom",
      mode: surfaceTone === "dark" ? "dark" : saved.mode === "dark" ? "dark" : "light",
      accent: validHex(saved.accent) ? saved.accent.toUpperCase() : defaults.accent,
      intensity: Number.isFinite(Number(saved.intensity)) ? clamp(Number(saved.intensity), 0, 100) : defaults.intensity,
      surfaceTone,
      radius: Number.isFinite(Number(saved.radius)) ? clamp(Number(saved.radius), 8, 32) : defaults.radius,
      fontScale: Number.isFinite(Number(saved.fontScale)) ? clamp(Number(saved.fontScale), 0.9, 1.2) : defaults.fontScale
    };
  }

  function readSettings() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return normalizeSettings(JSON.parse(saved));
      const oldTheme = localStorage.getItem(legacyThemeKey);
      if (oldTheme === "dark") return { ...defaults, mode: "dark", surfaceTone: "dark" };
    } catch (error) {
      console.error("Dizayn ayarlarını oxumaq mümkün olmadı.", error);
    }
    return { ...defaults };
  }

  function hexToRgb(hex) {
    return {
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16)
    };
  }

  function rgbToHex({ r, g, b }) {
    return `#${[r, g, b].map((value) => Math.round(value).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  }

  function rgbToHsl({ r, g, b }) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (delta) {
      s = delta / (1 - Math.abs(2 * l - 1));
      if (max === r) h = ((g - b) / delta) % 6;
      else if (max === g) h = (b - r) / delta + 2;
      else h = (r - g) / delta + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    return { h, s, l };
  }

  function hslToHex({ h, s, l }) {
    const chroma = (1 - Math.abs(2 * l - 1)) * s;
    const section = h / 60;
    const secondary = chroma * (1 - Math.abs(section % 2 - 1));
    const match = l - chroma / 2;
    let rgb;
    if (section < 1) rgb = { r: chroma, g: secondary, b: 0 };
    else if (section < 2) rgb = { r: secondary, g: chroma, b: 0 };
    else if (section < 3) rgb = { r: 0, g: chroma, b: secondary };
    else if (section < 4) rgb = { r: 0, g: secondary, b: chroma };
    else if (section < 5) rgb = { r: secondary, g: 0, b: chroma };
    else rgb = { r: chroma, g: 0, b: secondary };
    return rgbToHex({ r: (rgb.r + match) * 255, g: (rgb.g + match) * 255, b: (rgb.b + match) * 255 });
  }

  function blendColors(first, second, ratio) {
    const a = hexToRgb(first);
    const b = hexToRgb(second);
    return rgbToHex({
      r: a.r * (1 - ratio) + b.r * ratio,
      g: a.g * (1 - ratio) + b.g * ratio,
      b: a.b * (1 - ratio) + b.b * ratio
    });
  }

  function getAccent() {
    const hsl = rgbToHsl(hexToRgb(settings.accent));
    hsl.s = clamp(hsl.s * (0.15 + settings.intensity / 100 * 1.7), 0, 1);
    return hslToHex(hsl);
  }

  function applyTheme(theme) {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    settings.mode = selectedTheme;
    settings.surfaceTone = selectedTheme === "dark" ? "dark" : settings.surfaceTone === "dark" ? "light" : settings.surfaceTone;
    settings.preset = "custom";
    applySettings();
    persistSettings(false);
  }

  function applySettings() {
    const tone = tones[settings.surfaceTone] || tones.light;
    const accent = getAccent();
    const accentSoft = blendColors(tone.surface, accent, settings.surfaceTone === "contrast" ? 0.18 : 0.12);
    root.dataset.theme = tone.scheme;
    root.style.colorScheme = tone.scheme;
    root.style.setProperty("--bg-main", tone.main);
    root.style.setProperty("--bg-surface", tone.surface);
    root.style.setProperty("--text-main", tone.text);
    root.style.setProperty("--accent", accent);
    root.style.setProperty("--accent-soft", accentSoft);
    root.style.setProperty("--radius", `${settings.radius}px`);
    root.style.setProperty("--font-scale", settings.fontScale);
    root.style.setProperty("--cream", tone.main);
    root.style.setProperty("--paper", tone.surface);
    root.style.setProperty("--ink", tone.text);
    root.style.setProperty("--muted", tone.muted);
    root.style.setProperty("--line", tone.line);
    root.style.setProperty("--indigo", accent);
    if (themeColor) themeColor.content = tone.main;
    const button = document.getElementById("theme-toggle");
    const icon = button && button.querySelector("[data-theme-icon]");
    if (button) button.setAttribute("aria-label", tone.scheme === "dark" ? "İşıqlı rejimi aktivləşdir" : "Qaranlıq rejimi aktivləşdir");
    if (icon) icon.textContent = tone.scheme === "dark" ? "☀" : "☾";
    updateControls();
    document.dispatchEvent(new Event("studyhub:design-updated"));
  }

  function getStatus() {
    return document.querySelector("[data-design-status]");
  }

  function persistSettings(showSuccess) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings));
      localStorage.setItem(legacyThemeKey, settings.mode);
      const status = getStatus();
      if (status) {
        status.textContent = showSuccess ? "Dəyişikliklər yadda saxlanıldı." : "";
        status.setAttribute("role", "status");
      }
    } catch (error) {
      const status = getStatus();
      if (status) {
        status.textContent = "Yaddaş doludur və ya əlçatan deyil; ayarlar tətbiq olunub, lakin saxlanmadı.";
        status.setAttribute("role", "alert");
      }
      console.error("Dizayn ayarlarını yadda saxlamaq mümkün olmadı.", error);
    }
  }

  function updateControls() {
    document.querySelectorAll("[data-design-control]").forEach((control) => {
      const key = control.dataset.designControl;
      if (Object.prototype.hasOwnProperty.call(settings, key)) control.value = settings[key];
    });
    document.querySelectorAll("[data-design-output]").forEach((output) => {
      const key = output.dataset.designOutput;
      output.textContent = key === "fontScale" ? `${Math.round(settings.fontScale * 100)}%` : key === "radius" ? `${settings.radius}px` : `${settings.intensity}%`;
    });
    document.querySelectorAll("[data-design-preset]").forEach((button) => {
      button.setAttribute("aria-pressed", String(settings.preset === button.dataset.designPreset));
    });
    document.querySelectorAll("[data-design-accent]").forEach((button) => {
      button.setAttribute("aria-pressed", String(settings.accent === button.dataset.designAccent));
    });
  }

  function setCustomValue(key, value) {
    if (key === "accent") {
      if (!validHex(value)) return false;
      settings.accent = value.toUpperCase();
    } else if (key === "surfaceTone") {
      if (!Object.prototype.hasOwnProperty.call(tones, value)) return false;
      settings.surfaceTone = value;
      settings.mode = value === "dark" ? "dark" : "light";
    } else if (key === "intensity") {
      settings.intensity = clamp(Number(value), 0, 100);
    } else if (key === "radius") {
      settings.radius = clamp(Number(value), 8, 32);
    } else if (key === "fontScale") {
      settings.fontScale = clamp(Number(value), 0.9, 1.2);
    } else {
      return false;
    }
    settings.preset = "custom";
    return true;
  }

  function selectPreset(name) {
    if (!Object.prototype.hasOwnProperty.call(presets, name)) return;
    settings = { ...presets[name] };
    applySettings();
    persistSettings(true);
  }

  try {
    applySettings();
  } catch (error) {
    console.error("Dizaynı tətbiq etmək mümkün olmadı.", error);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const dialog = document.getElementById("design-dialog");
    document.addEventListener("click", (event) => {
      const openButton = event.target.closest("[data-design-open]");
      if (openButton) {
        if (dialog && !dialog.open) dialog.showModal();
        return;
      }
      if (event.target.closest("[data-design-close]")) {
        if (dialog && dialog.open) dialog.close();
        return;
      }
      const presetButton = event.target.closest("[data-design-preset]");
      if (presetButton) {
        selectPreset(presetButton.dataset.designPreset);
        return;
      }
      const swatch = event.target.closest("[data-design-accent]");
      if (swatch && setCustomValue("accent", swatch.dataset.designAccent)) {
        applySettings();
        persistSettings(true);
        return;
      }
      if (event.target === dialog) dialog.close();
      if (event.target.closest("[data-design-reset]")) {
        settings = { ...defaults };
        applySettings();
        persistSettings(true);
      }
    });
    document.addEventListener("input", (event) => {
      const control = event.target.closest("[data-design-control]");
      if (!control || !setCustomValue(control.dataset.designControl, control.value)) return;
      applySettings();
    });
    document.addEventListener("change", (event) => {
      const control = event.target.closest("[data-design-control]");
      if (!control || !setCustomValue(control.dataset.designControl, control.value)) return;
      applySettings();
      persistSettings(true);
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-theme-toggle]")) return;
      applyTheme(settings.mode === "dark" ? "light" : "dark");
    });
  });
})();
