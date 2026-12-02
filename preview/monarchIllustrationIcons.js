const VB_W = 140;
const VB_H = 150;
const ANCHOR_X = 70;
const ANCHOR_Y = 128;
const MAP_SIZE = 56;

function iconTransform(size) {
  const s = size / VB_W;
  return `translate(${-ANCHOR_X * s},${-ANCHOR_Y * s}) scale(${s})`;
}

function el(name, attrs, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.appendChild(node);
  return node;
}

function appendPeter(parent) {
  el("path", { fill: "#4A3228", d: "M48 42 C52 28 68 22 84 26 C96 30 102 40 100 52 C98 58 94 62 88 64 L52 64 C46 60 44 52 48 42 Z" }, parent);
  el("path", { fill: "#E8D4C4", stroke: "#5A5060", "stroke-width": "0.6", d: "M54 38 C70 32 88 38 92 54 C94 68 88 82 70 88 C52 88 44 72 46 56 C48 44 52 40 54 38 Z" }, parent);
  el("path", { fill: "#4A3228", d: "M64 70 C72 74 78 72 84 68 C86 72 82 78 72 80 C66 80 62 76 64 70 Z" }, parent);
  el("path", { fill: "#3D5C48", stroke: "#5A5060", "stroke-width": "0.75", d: "M38 88 L102 88 L98 132 L42 132 Z" }, parent);
  el("path", { fill: "#8B3D48", d: "M42 88 H98 V96 H42 Z" }, parent);
  el("path", { fill: "#D4B878", d: "M48 92 H92 V94 H48 Z" }, parent);
}

function appendCatherine(parent) {
  el("path", { fill: "#E8E4DC", d: "M42 36 C50 20 72 18 92 24 C108 30 112 44 108 56 C104 64 98 68 90 68 L50 66 C44 58 40 48 42 36 Z" }, parent);
  el("path", { fill: "#D4B878", stroke: "#A88848", "stroke-width": "0.6", d: "M58 22 L70 14 L82 22 L78 30 L62 30 Z" }, parent);
  el("path", { fill: "#E8D4C4", stroke: "#5A5060", "stroke-width": "0.55", d: "M52 40 C68 34 88 38 94 54 C96 70 88 84 70 88 C52 86 46 68 48 52 C50 42 52 40 52 40 Z" }, parent);
  el("path", { fill: "#4A6088", stroke: "#5A5060", "stroke-width": "0.75", d: "M36 86 L104 86 L100 134 L40 134 Z" }, parent);
  el("path", { fill: "#FAF6EE", d: "M46 90 H94 V108 H46 Z", opacity: "0.9" }, parent);
  el("path", { fill: "#8B3D48", d: "M40 86 H100 V92 H40 Z", opacity: "0.85" }, parent);
}

function appendMaria(parent) {
  el("path", { fill: "#E8E4DC", d: "M50 40 C56 30 70 28 84 32 C94 36 98 46 96 56 C94 62 88 66 82 66 L54 64 C48 58 48 48 50 40 Z" }, parent);
  el("path", { fill: "#D4B878", d: "M62 30 L70 26 L78 30 L74 36 L66 36 Z", stroke: "#A88848", "stroke-width": "0.45" }, parent);
  el("path", { fill: "#E8D4C4", stroke: "#5A5060", "stroke-width": "0.55", d: "M54 42 C70 38 86 44 90 58 C92 72 84 84 68 86 C52 86 46 70 48 54 C50 46 52 42 54 42 Z" }, parent);
  el("path", { fill: "#2E3D56", stroke: "#5A5060", "stroke-width": "0.75", d: "M40 88 L100 88 L96 132 L44 132 Z" }, parent);
  el("path", { fill: "#FAF6EE", d: "M48 92 H92 V124 H48 Z" }, parent);
  el("path", { fill: "#D4B878", d: "M44 88 H96 V94 H44 Z", opacity: "0.85" }, parent);
}

function appendFrederick(parent) {
  el("path", { fill: "#E8E4DC", d: "M52 38 C58 28 74 26 88 32 C98 38 100 48 98 58 L54 62 C48 54 48 44 52 38 Z" }, parent);
  el("path", { fill: "#3D4F6A", stroke: "#D4B878", "stroke-width": "0.7", d: "M56 32 L72 18 L88 32 L84 40 L60 40 Z" }, parent);
  el("path", { fill: "#E8D4C4", stroke: "#5A5060", "stroke-width": "0.55", d: "M54 40 C70 36 88 42 92 56 C94 70 86 82 70 86 C54 84 48 68 50 52 C52 42 54 40 54 40 Z" }, parent);
  el("path", { fill: "#3D4F6A", stroke: "#5A5060", "stroke-width": "0.75", d: "M38 88 L102 88 L98 134 L42 134 Z" }, parent);
  el("path", { fill: "#8B3D48", d: "M42 88 H98 V96 H42 Z" }, parent);
}

const APPENDERS = {
  "peter-the-great": appendPeter,
  "catherine-ii": appendCatherine,
  "maria-theresa": appendMaria,
  "frederick-ii": appendFrederick,
};

export function appendRococoMonarchIllustration(parent, illustrationId, size = MAP_SIZE) {
  const wrap = el("g", { class: "map-person-illustration-marker__art-wrap" }, parent);
  const inner = el("g", { transform: iconTransform(size) }, wrap);
  const draw = APPENDERS[illustrationId];
  if (draw) draw(inner);
}

export function illustrationSidebarMarkup(illustrationId) {
  return `<svg class="sidebar-person-archive-illustration-svg" viewBox="0 0 ${VB_W} ${VB_H}" width="72" height="96" aria-hidden="true"></svg>`;
}

export function fillIllustrationSidebarSvg(svgEl, illustrationId) {
  const draw = APPENDERS[illustrationId];
  if (svgEl && draw) draw(svgEl);
}