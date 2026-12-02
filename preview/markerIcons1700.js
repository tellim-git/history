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

function wrap1700(parent, className, size) {
  const wrap = el("g", { class: className }, parent);
  return el("g", { transform: iconTransform(size) }, wrap);
}

export function appendAustrianSuccessionCrownIcon(parent, size) {
  const icon = wrap1700(
    parent,
    "map-event-marker__icon-wrap map-event-marker__icon-wrap--austrian-succession-crown",
    size
  );
  el("path", { fill: "#C8CCD4", stroke: "#6A5E70", "stroke-width": "0.75", d: "M12 50 L18 12 L22 48 Z", transform: "rotate(-32 18 32)" }, icon);
  el("path", { fill: "#C8CCD4", stroke: "#6A5E70", "stroke-width": "0.75", d: "M12 50 L18 12 L22 48 Z", transform: "rotate(32 46 32)" }, icon);
  el("circle", { cx: "18", cy: "14", r: "2", fill: "#D4B878", stroke: "#6A5E70", "stroke-width": "0.35" }, icon);
  el("circle", { cx: "46", cy: "14", r: "2", fill: "#D4B878", stroke: "#6A5E70", "stroke-width": "0.35" }, icon);
  el("path", {
    fill: "#D4B878",
    stroke: "#6A5E70",
    "stroke-width": "0.85",
    d: "M18 38 L22 22 L26 38 L30 26 L34 38 L38 22 L42 38 L40 46 L24 46 Z",
  }, icon);
  el("path", { fill: "#6E2E38", d: "M22 42 H42 V46 H22 Z" }, icon);
  el("ellipse", { cx: "32", cy: "18", rx: "3.2", ry: "2.2", fill: "#F0E6C8", stroke: "#6A5E70", "stroke-width": "0.4" }, icon);
  [
    [26, 28],
    [32, 24],
    [38, 28],
  ].forEach(([cx, cy]) =>
    el("circle", { cx: String(cx), cy: String(cy), r: "1.5", fill: "#FAF6EE", stroke: "#D4B878", "stroke-width": "0.35" }, icon)
  );
}

export function appendSevenYearsWarShieldIcon(parent, size) {
  const icon = wrap1700(
    parent,
    "map-event-marker__icon-wrap map-event-marker__icon-wrap--seven-years-war-shield",
    size
  );
  el("path", { fill: "#8B3D48", stroke: "#6A5E70", "stroke-width": "0.55", d: "M8 18 L8 38 Q8 48 14 52 L14 18 Z", opacity: "0.88" }, icon);
  el("path", { fill: "#2E3D56", stroke: "#6A5E70", "stroke-width": "0.55", d: "M56 18 L56 38 Q56 48 50 52 L50 18 Z", opacity: "0.88" }, icon);
  el("path", { fill: "none", stroke: "#D4B878", "stroke-width": "0.9", d: "M10 48 Q18 52 24 50 Q20 58 12 54 Q8 50 10 48 Z" }, icon);
  el("path", { fill: "none", stroke: "#D4B878", "stroke-width": "0.9", d: "M54 48 Q46 52 40 50 Q44 58 52 54 Q56 50 54 48 Z" }, icon);
  el("path", {
    fill: "#5A6D8C",
    stroke: "#D4B878",
    "stroke-width": "1.1",
    d: "M32 14 Q48 16 50 30 Q52 46 32 52 Q12 46 14 30 Q16 16 32 14 Z",
  }, icon);
  el("circle", { cx: "32", cy: "32", r: "9", fill: "#F0E6C8", stroke: "#D4B878", "stroke-width": "0.75" }, icon);
  el("circle", { cx: "32", cy: "32", r: "6.5", fill: "#2E3D56", stroke: "#6A5E70", "stroke-width": "0.45", opacity: "0.85" }, icon);
  el("ellipse", { cx: "32", cy: "32", rx: "6.2", ry: "4.8", fill: "none", stroke: "#D4B878", "stroke-width": "0.5" }, icon);
  el("path", { fill: "none", stroke: "#D4B878", "stroke-width": "0.45", d: "M26 32 H38 M32 26 V38", opacity: "0.7" }, icon);
}