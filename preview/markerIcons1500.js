const VB = 64;
const CX = 32;
const CY = 32;

/** @param {number} size @param {number} design @param {number} cx @param {number} cy */
function iconTransform(size, design, cx, cy) {
  const s = size / design;
  return `translate(${-cx * s},${-cy * s}) scale(${s})`;
}

function el(name, attrs, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.appendChild(node);
  return node;
}

export function appendVictoriaIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--victoria" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY + 2) }, wrap);
  el("path", { fill: "#6B452D", stroke: "#59432E", "stroke-width": "1", d: "M4 42 L10 32 L54 32 L60 42 Q32 50 4 42 Z" }, icon);
  el("rect", { x: "23", y: "10", width: "14", height: "11", fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "0.55" }, icon);
  el("rect", { x: "29.3", y: "11", width: "2.2", height: "9", fill: "#82363D" }, icon);
  el("rect", { x: "24", y: "14.8", width: "12", height: "1.6", fill: "#82363D" }, icon);
  el("path", { fill: "none", stroke: "#C5A063", "stroke-width": "1.1", d: "M6 46 Q18 42 32 45 T58 46" }, icon);
}

export function appendNinetyFiveThesesIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--ninety-five-theses" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("path", { fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "1", d: "M14 10 L50 10 L50 54 L14 54 Z" }, icon);
  [18, 23, 28, 33, 38, 43, 48].forEach((y) =>
    el("path", { stroke: "#3D2818", "stroke-width": "0.85", opacity: "0.7", d: `M18 ${y} H44` }, icon)
  );
  el("path", { fill: "none", stroke: "#59432E", "stroke-width": "1.1", d: "M46 44 L56 54" }, icon);
  el("path", { fill: "#59432E", stroke: "#C5A063", "stroke-width": "0.45", d: "M53.5 50.5 L58.5 55.5 L54.8 57.2 L51.8 53.8 Z" }, icon);
}

export function appendRoyalCrownIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--royal-supremacy-crown" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("path", { fill: "#C5A063", stroke: "#59432E", "stroke-width": "1", d: "M12 40 L16 22 L22 30 L32 14 L42 30 L48 22 L52 40 Z" }, icon);
  el("rect", { x: "12", y: "40", width: "40", height: "5", fill: "#C5A063", stroke: "#59432E", "stroke-width": "0.8" }, icon);
  el("circle", { cx: "32", cy: "36", r: "2.6", fill: "#82363D", stroke: "#59432E", "stroke-width": "0.5" }, icon);
}

export function appendJesuitIHSIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--jesuit-ihs" }, parent);
  const iconRoot = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  for (let i = 0; i < 12; i++) {
    const deg = i * 30;
    const rad = (deg * Math.PI) / 180;
    el("line", {
      x1: "32",
      y1: "32",
      x2: String(32 + 22 * Math.cos(rad)),
      y2: String(32 + 22 * Math.sin(rad)),
      stroke: "#C5A063",
      "stroke-width": "0.9",
      opacity: "0.55",
    }, iconRoot);
  }
  el("circle", { cx: "32", cy: "32", r: "17", fill: "#E8D4A7", stroke: "#C5A063", "stroke-width": "1" }, iconRoot);
  const text = el("text", { x: "32", y: "37", "text-anchor": "middle", "font-size": "13", fill: "#59432E", "font-weight": "700" }, iconRoot);
  text.textContent = "IHS";
}

export function appendTrentCathedralIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--trent-cathedral" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY + 2) }, wrap);
  el("path", { fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "1", d: "M20 44 L32 28 L44 44 V52 H20 Z" }, icon);
  el("path", { fill: "#E0C58D", stroke: "#59432E", "stroke-width": "0.85", d: "M10 52 L14 22 L18 52 Z" }, icon);
  el("path", { fill: "#E0C58D", stroke: "#59432E", "stroke-width": "0.85", d: "M46 52 L50 20 L54 52 Z" }, icon);
  el("circle", { cx: "32", cy: "40", r: "5.5", fill: "#2A3850", stroke: "#C5A063", "stroke-width": "0.8" }, icon);
}

export function appendAugsburgPeaceIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--augsburg-peace" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("path", { fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "1", d: "M14 14 H50 V50 H14 Z" }, icon);
  el("ellipse", { cx: "44", cy: "44", rx: "7", ry: "5", fill: "#82363D", stroke: "#C5A063", "stroke-width": "0.7" }, icon);
  el("path", { fill: "none", stroke: "#5B7047", "stroke-width": "1.2", d: "M46 20 Q54 18 52 12 Q48 16 46 20" }, icon);
}

export function appendActOfUniformityIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--act-of-uniformity" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("path", { fill: "#C5A063", stroke: "#59432E", "stroke-width": "1", d: "M14 38 L18 24 L24 30 L32 16 L40 30 L46 24 L50 38 Z" }, icon);
  el("path", { fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "0.9", d: "M20 44 H44 V58 H20 Z" }, icon);
}

export function appendHuguenotShieldIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--huguenot-shield-swords" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("path", { fill: "#82363D", stroke: "#59432E", "stroke-width": "1", d: "M32 10 Q48 14 48 30 Q48 46 32 54 Q16 46 16 30 Q16 14 32 10 Z" }, icon);
  el("path", { stroke: "#C5A063", "stroke-width": "1.2", d: "M32 18 V46 M26 28 H38" }, icon);
}

export function appendStBartholomewCandleIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--st-bartholomew-candle" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("rect", { x: "29", y: "24", width: "6", height: "24", fill: "#F3EDE0", stroke: "#59432E", "stroke-width": "0.8" }, icon);
  el("ellipse", { cx: "32", cy: "21", rx: "5", ry: "6.5", fill: "#E8C56A", stroke: "#C5A063", "stroke-width": "0.7" }, icon);
}

export function appendEdictOfNantesIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--edict-of-nantes" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("path", { fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "1", d: "M16 16 Q32 12 48 16 L46 50 Q32 54 18 50 Z" }, icon);
  el("ellipse", { cx: "44", cy: "44", rx: "10", ry: "7.5", fill: "#82363D", stroke: "#C5A063", "stroke-width": "0.85" }, icon);
}

export function appendArmadaDuelIcon(parent, size) {
  const wrap = el("g", { class: "map-event-marker__icon-wrap map-event-marker__icon-wrap--armada-duel" }, parent);
  const icon = el("g", { transform: iconTransform(size, VB, CX, CY) }, wrap);
  el("path", { fill: "#6B452D", stroke: "#59432E", "stroke-width": "0.9", d: "M8 42 L12 34 L22 34 L26 42 Z" }, icon);
  el("path", { fill: "#435263", stroke: "#59432E", "stroke-width": "0.9", d: "M38 42 L42 34 L52 34 L56 42 Z" }, icon);
}