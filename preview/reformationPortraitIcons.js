import { REFORMATION_ARCHIVE_LAYOUT } from "./reformationArchiveLayout.js";

const FRAME = REFORMATION_ARCHIVE_LAYOUT.portraitSize;
const FRAME_HALF = FRAME / 2;
const INNER = FRAME_HALF - 4.5;

const PORTRAIT_SRC = {
  "martin-luther": { src: "./assets/portraits/martin-luther.jpg", biasY: -3, sidebarPos: "50% 18%" },
  "john-calvin": { src: "./assets/portraits/john-calvin.jpg", biasY: -2, sidebarPos: "42% 12%" },
  "henry-viii": { src: "./assets/portraits/henry-viii.jpg", biasY: -4, sidebarPos: "50% 20%" },
  "elizabeth-i": { src: "./assets/portraits/elizabeth-i.jpg", biasY: -3, sidebarPos: "50% 10%" },
  "louis-xiv": { src: "./assets/portraits/louis-xiv.jpg", biasY: -2, sidebarPos: "50% 6%" },
  "philip-ii": { src: "./assets/portraits/philip-ii.jpg", biasY: -3, sidebarPos: "50% 8%" },
  "thomas-hobbes": { src: "./assets/portraits/thomas-hobbes.jpg", biasY: -2, sidebarPos: "50% 8%" },
  "john-locke": { src: "./assets/portraits/john-locke.jpg", biasY: -2, sidebarPos: "50% 6%" },
  "jean-jacques-rousseau": { src: "./assets/portraits/jean-jacques-rousseau.jpg", biasY: -2, sidebarPos: "50% 6%" },
};

export function portraitSidebarMarkup(portrait) {
  const cfg = PORTRAIT_SRC[portrait] ?? PORTRAIT_SRC["martin-luther"];
  return `<img class="sidebar-person-archive-portrait-img" src="${cfg.src}" alt="" loading="lazy" decoding="async" style="object-position:${cfg.sidebarPos}" />`;
}

let clipCounter = 0;

function el(name, attrs, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.appendChild(node);
  return node;
}

export function appendReformationPortraitMedal(parent, portrait) {
  const cfg = PORTRAIT_SRC[portrait] ?? PORTRAIT_SRC["martin-luther"];
  const clipId = `reformation-portrait-clip-${portrait}-${clipCounter++}`;
  const g = el("g", { class: "reformation-portrait-medal" }, parent);

  el("circle", { r: String(FRAME_HALF), fill: "none", stroke: "#C5A063", "stroke-width": "1.35" }, g);
  el("circle", { r: String(FRAME_HALF - 2.2), fill: "none", stroke: "#C5A063", "stroke-width": "0.55" }, g);
  el("circle", {
    r: String(INNER),
    fill: "#1a1410",
    stroke: "#59432E",
    "stroke-width": "0.75",
    opacity: "0.92",
  }, g);

  const defs = el("defs", {}, g);
  const clip = el("clipPath", { id: clipId }, defs);
  el("circle", { r: String(INNER - 0.35) }, clip);

  const innerSize = INNER * 2;
  el(
    "image",
    {
      href: cfg.src,
      x: String(-INNER),
      y: String(-INNER + cfg.biasY),
      width: String(innerSize),
      height: String(innerSize),
      "clip-path": `url(#${clipId})`,
      preserveAspectRatio: "xMidYMid slice",
    },
    g
  );

  el("circle", {
    r: String(FRAME_HALF - 1.1),
    fill: "none",
    stroke: "#C5A063",
    "stroke-width": "0.4",
    opacity: "0.85",
  }, g);
}