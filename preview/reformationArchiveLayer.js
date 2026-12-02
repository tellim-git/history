import { REFORMATION_ARCHIVE_LAYOUT } from "./reformationArchiveLayout.js";
import { MONARCH_ARCHIVE_LAYOUT } from "./monarchArchiveLayout.js";
import { SOCIAL_CONTRACT_ARCHIVE_LAYOUT } from "./socialContractArchiveLayout.js";
import { appendReformationPortraitMedal } from "./reformationPortraitIcons.js";
import { elPinFloat } from "./pinFloatMotion.js";

const ARCHIVE_PAGES = {
  b: {
    layout: REFORMATION_ARCHIVE_LAYOUT,
    className: "reformation-archive",
    titleKo: "종교개혁",
    titleEn: "THE REFORMATION",
    ruleHalf: 58,
  },
  c: {
    layout: MONARCH_ARCHIVE_LAYOUT,
    className: "reformation-archive monarch-archive",
    titleKo: "유럽의 군주들",
    titleEn: "MONARCHS OF EUROPE",
    ruleHalf: 72,
  },
  d: {
    layout: SOCIAL_CONTRACT_ARCHIVE_LAYOUT,
    className: "reformation-archive social-contract-archive",
    titleKo: "사회계약설",
    titleEn: "SOCIAL CONTRACT THEORY",
    ruleHalf: 72,
  },
};

function el(name, attrs, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.appendChild(node);
  return node;
}

function createPersonArchiveMarker(ev, layout, selected, onSelect) {
  const SEAL_R = layout.sealRadius;
  const FRAME_HALF = layout.portraitSize / 2;
  const NAME_KO_Y = FRAME_HALF + 14;
  const NAME_EN_Y = FRAME_HALF + 28;
  const NAME_COUNTRY_Y = FRAME_HALF + 40;

  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", `map-person-archive-marker${selected ? " map-person-archive-marker--selected" : ""}`);
  g.setAttribute("transform", `translate(${ev.mapSvgPosition.x},${ev.mapSvgPosition.y})`);
  g.setAttribute("role", "button");
  g.setAttribute("tabindex", "0");
  g.setAttribute("aria-label", ev.title);

  const column = el("g", { class: "map-person-archive-marker__column" }, g);
  const float = elPinFloat(column, ev.id);
  el("circle", { class: "map-event-marker__hit", r: String(SEAL_R + 10), cx: "0", cy: "0" }, float);

  const medal = el("g", { class: "map-person-archive-marker__medal" }, float);
  appendReformationPortraitMedal(medal, ev.personArchive?.portrait ?? "martin-luther");

  const labels = el("g", { class: "map-person-archive-marker__labels" }, column);
  el("text", { class: "map-person-archive-marker__name-ko", y: String(NAME_KO_Y), x: "0", "text-anchor": "middle" }, labels).textContent =
    ev.archiveLabel.nameKo;
  el("text", { class: "map-person-archive-marker__name-en", y: String(NAME_EN_Y), x: "0", "text-anchor": "middle" }, labels).textContent =
    ev.archiveLabel.nameEn;
  if (ev.archiveLabel.countryKo) {
    el(
      "text",
      { class: "map-person-archive-marker__name-country", y: String(NAME_COUNTRY_Y), x: "0", "text-anchor": "middle" },
      labels
    ).textContent = ev.archiveLabel.countryKo;
  }

  const activate = (e) => {
    e.stopPropagation();
    onSelect(ev.id);
  };
  g.addEventListener("click", activate);
  g.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate(e);
    }
  });
  return g;
}

export function appendReformationArchive(parent, events, pageId, selectedEventId, onSelect) {
  const page = ARCHIVE_PAGES[pageId];
  if (!page) return;
  const figures = events.filter((e) => e.markerType === "person-archive");
  if (figures.length === 0) return;

  const { columnX, titleBlockY } = page.layout;
  const archiveG = el("g", { class: page.className }, parent);
  const titleG = el("g", { class: "reformation-archive__title", transform: `translate(${columnX},${titleBlockY})` }, archiveG);
  el("text", { class: "reformation-archive__title-ko", y: "0", "text-anchor": "middle" }, titleG).textContent = page.titleKo;
  el("text", { class: "reformation-archive__title-en", y: "20", "text-anchor": "middle" }, titleG).textContent = page.titleEn;
  el(
    "line",
    { class: "reformation-archive__title-rule", x1: String(-page.ruleHalf), y1: "30", x2: String(page.ruleHalf), y2: "30" },
    titleG
  );

  figures
    .sort((a, b) => {
      const aSel = selectedEventId === a.id ? 1 : 0;
      const bSel = selectedEventId === b.id ? 1 : 0;
      if (aSel !== bSel) return aSel - bSel;
      return (a.mapSvgPosition?.y ?? 0) - (b.mapSvgPosition?.y ?? 0);
    })
    .forEach((ev) => {
      archiveG.appendChild(createPersonArchiveMarker(ev, page.layout, selectedEventId === ev.id, onSelect));
    });
}