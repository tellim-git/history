/** 연도 = 논리적 페이지. pageId는 지도 표식·레이어 키 */
export const YEAR_PAGE_IDS = { 1400: "a", 1500: "b", 1600: "c", 1700: "d" };

export const YEAR_THEMES = {
  1400: {
    era: "medieval",
    eraCaptionKo: "중세 왕실 기록 보관소",
    label: "Medieval Royal Archive",
    vars: {
      "--page-bg": "#281c20",
      "--sidebar-bg": "#eee3ca",
      "--title-color": "#f2e8da",
      "--era-caption-color": "#d4b896",
      "--text-primary": "#f2e8da",
      "--sidebar-text-primary": "#4a2832",
      "--accent-gold": "#c4a064",
      "--border-gold": "#aa8951",
      "--border-inner": "#c9b28a",
      "--divider": "#d4c4a8",
      "--timeline-line": "#6a5058",
      "--timeline-active": "#f5ead8",
      "--timeline-inactive": "#a8949c",
      "--map-land-fill": "#e8d9b8",
      "--map-sea-fill": "#3d3038",
      "--map-border-stroke": "#9a7d52",
      "--map-frame-outer": "#aa8951",
      "--map-frame-inner": "#6b5432",
      "--sidebar-shadow": "0 4px 24px rgba(0,0,0,0.35)",
      "--ornament-opacity": "0.55",
    },
  },
  1500: {
    era: "renaissance",
    eraCaptionKo: "르네상스 미술관",
    label: "Renaissance Gallery",
    vars: {
      "--page-bg": "#333d32",
      "--sidebar-bg": "#f0e8d5",
      "--title-color": "#eef2e4",
      "--era-caption-color": "#c9b888",
      "--sidebar-text-primary": "#2a3d30",
      "--accent-gold": "#b89858",
      "--border-gold": "#a38a52",
      "--border-inner": "#c4b896",
      "--divider": "#d9ccb0",
      "--timeline-line": "#5a6458",
      "--timeline-active": "#f8f4e8",
      "--timeline-inactive": "#9caa94",
      "--map-land-fill": "#efe6d0",
      "--map-sea-fill": "#4a5a52",
      "--map-border-stroke": "#8f7a4c",
      "--map-frame-outer": "#a38a52",
      "--map-frame-inner": "#6d5c38",
      "--sidebar-shadow": "0 4px 22px rgba(0,0,0,0.28)",
      "--ornament-opacity": "0.5",
    },
  },
  1600: {
    era: "baroque",
    eraCaptionKo: "바로크 왕궁",
    label: "Baroque Palace",
    vars: {
      "--page-bg": "#171b23",
      "--sidebar-bg": "#29212a",
      "--title-color": "#f0e0b8",
      "--era-caption-color": "#c9a878",
      "--sidebar-text-primary": "#f0e0b8",
      "--accent-gold": "#c4a468",
      "--border-gold": "#b49358",
      "--border-inner": "#8a7048",
      "--divider": "#544a52",
      "--timeline-line": "#4a4248",
      "--timeline-active": "#f5e8c0",
      "--timeline-inactive": "#908898",
      "--map-land-fill": "#4a4038",
      "--map-sea-fill": "#0f141c",
      "--map-border-stroke": "#9a8258",
      "--map-frame-outer": "#b49358",
      "--map-frame-inner": "#6d5838",
      "--sidebar-shadow": "0 6px 28px rgba(0,0,0,0.45)",
      "--ornament-opacity": "0.6",
    },
  },
  1700: {
    era: "rococo",
    eraCaptionKo: "로코코 귀족 살롱",
    label: "Rococo Salon",
    vars: {
      "--page-bg": "#d4dce0",
      "--sidebar-bg": "#faf2e6",
      "--title-color": "#3a5568",
      "--era-caption-color": "#6a8494",
      "--sidebar-text-primary": "#3a5568",
      "--accent-gold": "#9a7858",
      "--border-gold": "#ad936d",
      "--border-inner": "#d4c4b0",
      "--divider": "#d0c4b8",
      "--timeline-line": "#9aadb8",
      "--timeline-active": "#3a5568",
      "--timeline-inactive": "#708898",
      "--map-land-fill": "#f7f0e4",
      "--map-sea-fill": "#b8cdd8",
      "--map-border-stroke": "#a08c6e",
      "--map-frame-outer": "#ad936d",
      "--map-frame-inner": "#c9b8a0",
      "--sidebar-shadow": "0 3px 18px rgba(82,107,122,0.15)",
      "--ornament-opacity": "0.48",
    },
  },
};

export function applyYearTheme(shell, year) {
  const t = YEAR_THEMES[year];
  if (!t) return;
  shell.dataset.era = t.era;
  shell.dataset.year = String(year);
  shell.dataset.pageId = YEAR_PAGE_IDS[year] ?? "";
  for (const [k, v] of Object.entries(t.vars)) {
    shell.style.setProperty(k, v);
  }
  const cap = document.getElementById("site-era-caption");
  const label = document.getElementById("site-era-label");
  if (cap) cap.textContent = t.eraCaptionKo;
  if (label) label.textContent = t.label;
  return t;
}