const VB = 64;
const CX = 32;
const CY = 32;

function iconTransform(size) {
  const s = size / VB;
  return `translate(${-CX * s},${-CY * s}) scale(${s})`;
}

function el(name, attrs, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.appendChild(node);
  return node;
}

function wrap1600(parent, className, size) {
  const wrap = el("g", { class: className }, parent);
  return el("g", { transform: iconTransform(size) }, wrap);
}

export function appendEastIndiaGalleonIcon(parent, size) {
  const icon = wrap1600(parent, "map-event-marker__icon-wrap map-event-marker__icon-wrap--east-india-galleon", size);
  el("path", { fill: "#5C4228", stroke: "#59432E", "stroke-width": "1", d: "M6 40 L10 34 L54 34 L58 40 Q32 48 6 40 Z" }, icon);
  el("path", { fill: "#6E4F2A", opacity: "0.35", d: "M12 36 L52 36 L54 39 L10 39 Z" }, icon);
  el("rect", { x: "28", y: "16", width: "2", height: "18", fill: "#59432E" }, icon);
  el("path", { fill: "#F3EDE0", stroke: "#59432E", "stroke-width": "0.55", d: "M14 18 H48 V32 H14 Z" }, icon);
  el("path", { fill: "#C5A063", opacity: "0.4", d: "M30 19 H32 V31 H30 Z M18 22 H44 V24 H18 Z" }, icon);
  el("circle", { cx: "46", cy: "46", r: "6", fill: "#6E4F2A", stroke: "#C5A063", "stroke-width": "0.8" }, icon);
  el("circle", { cx: "43", cy: "45", r: "4.5", fill: "#C5A063", stroke: "#59432E", "stroke-width": "0.5" }, icon);
  el("circle", { cx: "49", cy: "47", r: "3.8", fill: "#F3EDE0", stroke: "#C5A063", "stroke-width": "0.45", opacity: "0.95" }, icon);
}

export function appendMayflowerIcon(parent, size) {
  const icon = wrap1600(parent, "map-event-marker__icon-wrap map-event-marker__icon-wrap--mayflower", size);
  el("path", { fill: "#5C4228", stroke: "#59432E", "stroke-width": "1", d: "M5 39 L9 33 L55 33 L59 39 Q32 47 5 39 Z" }, icon);
  el("rect", { x: "27", y: "14", width: "2.2", height: "19", fill: "#59432E" }, icon);
  el("path", { fill: "#F3EDE0", stroke: "#59432E", "stroke-width": "0.55", d: "M12 16 H50 V31 H12 Z" }, icon);
  el("rect", { x: "17", y: "19", width: "10", height: "7", fill: "#435263", stroke: "#59432E", "stroke-width": "0.45" }, icon);
  el("path", { fill: "#C5A063", d: "M21 19 H23 V26 H21 Z M24 21 H28 V23 H24 Z" }, icon);
  el("path", { fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "0.7", d: "M40 42 Q52 40 54 48 L48 54 Q38 52 40 42 Z" }, icon);
  el("path", { stroke: "#3D2818", "stroke-width": "0.5", opacity: "0.5", d: "M43 45 H50 M43 48 H49" }, icon);
  el("path", { fill: "#59432E", stroke: "#C5A063", "stroke-width": "0.4", d: "M52 51 L57 56 L53 58 L50 54 Z" }, icon);
}

export function appendThirtyYearsWarIcon(parent, size) {
  const icon = wrap1600(parent, "map-event-marker__icon-wrap map-event-marker__icon-wrap--thirty-years-war", size);
  el("path", { fill: "#82363D", stroke: "#C5A063", "stroke-width": "1.25", d: "M32 8 Q50 12 52 30 Q54 48 32 56 Q10 48 12 30 Q14 12 32 8 Z" }, icon);
  el("path", { stroke: "#C5A063", "stroke-width": "1.2", d: "M32 20 V48 M24 30 H40" }, icon);
  el("path", { fill: "#D8D4CC", stroke: "#59432E", "stroke-width": "0.85", d: "M10 52 L16 8 L19 52 Z", transform: "rotate(-38 16 30)" }, icon);
  el("path", { fill: "#D8D4CC", stroke: "#59432E", "stroke-width": "0.85", d: "M10 52 L16 8 L19 52 Z", transform: "rotate(38 48 30)" }, icon);
  el("circle", { cx: "16", cy: "14", r: "1.6", fill: "#C5A063", stroke: "#59432E", "stroke-width": "0.35" }, icon);
  el("circle", { cx: "48", cy: "14", r: "1.6", fill: "#C5A063", stroke: "#59432E", "stroke-width": "0.35" }, icon);
}

export function appendFontainebleauRevocationIcon(parent, size) {
  const icon = wrap1600(
    parent,
    "map-event-marker__icon-wrap map-event-marker__icon-wrap--fontainebleau-revocation",
    size
  );
  el("path", {
    fill: "#C5A063",
    stroke: "#59432E",
    "stroke-width": "0.85",
    d: "M26 8 H38 V12 L34 16 H30 L26 12 Z M28 16 V20 H36 V16",
  }, icon);
  el("circle", { cx: "32", cy: "10", r: "1.2", fill: "#F3EDE0", stroke: "#59432E", "stroke-width": "0.35" }, icon);
  el("path", {
    fill: "#E8D4A7",
    stroke: "#59432E",
    "stroke-width": "1",
    d: "M18 22 Q32 18 46 22 L44 50 Q32 54 20 50 Z",
  }, icon);
  [26, 31, 36, 41].forEach((y) =>
    el("path", { stroke: "#3D2818", "stroke-width": "0.55", opacity: "0.45", d: `M24 ${y} H42` }, icon)
  );
  el("path", {
    fill: "#82363D",
    stroke: "#C5A063",
    "stroke-width": "0.75",
    d: "M44 44 Q52 42 54 48 Q50 54 42 52 Q40 46 44 44 Z",
  }, icon);
  el("path", { stroke: "#F3EDE0", "stroke-width": "0.9", d: "M46 46 L50 50 M48 44 L52 48", opacity: "0.85" }, icon);
}

export function appendDutchIndependenceIcon(parent, size) {
  const icon = wrap1600(parent, "map-event-marker__icon-wrap map-event-marker__icon-wrap--dutch-independence", size);
  el("rect", { x: "20", y: "10", width: "2.4", height: "46", fill: "#6E4F2A", stroke: "#C5A063", "stroke-width": "0.5" }, icon);
  el("circle", { cx: "21.2", cy: "8", r: "2.2", fill: "#C5A063", stroke: "#59432E", "stroke-width": "0.45" }, icon);
  el("path", { d: "M24 14 H48 V24 H24 Z", fill: "#C9483A", stroke: "#59432E", "stroke-width": "0.55" }, icon);
  el("path", { d: "M24 24 H48 V34 H24 Z", fill: "#F3EDE0", stroke: "#59432E", "stroke-width": "0.45" }, icon);
  el("path", { d: "M24 34 H48 V44 H24 Z", fill: "#435263", stroke: "#59432E", "stroke-width": "0.45" }, icon);
  el("path", { fill: "none", stroke: "#5C4228", "stroke-width": "1.1", d: "M38 46 C42 48 46 50 50 52 M40 50 C44 52 48 54 52 56" }, icon);
}

export function appendWestphaliaTreatyIcon(parent, size) {
  const icon = wrap1600(parent, "map-event-marker__icon-wrap map-event-marker__icon-wrap--westphalia-treaty", size);
  el("path", { fill: "#E8D4A7", stroke: "#59432E", "stroke-width": "1", d: "M14 12 Q32 8 50 12 L48 52 Q32 56 16 52 Z" }, icon);
  [18, 23, 28, 33, 38, 43].forEach((y) =>
    el("path", { stroke: "#3D2818", "stroke-width": "0.55", opacity: "0.45", d: `M20 ${y} H44` }, icon)
  );
  el("ellipse", { cx: "46", cy: "44", rx: "9", ry: "7", fill: "#82363D", stroke: "#C5A063", "stroke-width": "0.9" }, icon);
  el("path", { fill: "#5B7047", stroke: "#59432E", "stroke-width": "0.55", d: "M8 36 Q4 30 10 26 Q14 32 12 38 Q8 40 8 36 Z" }, icon);
  el("path", { stroke: "#5B7047", "stroke-width": "0.65", d: "M10 38 V50" }, icon);
}