const TOOLTIP_WIDTH = 108;
const TOOLTIP_HEIGHT = 18;
const TOOLTIP_GAP = 12;
const MAP_W = 1000;
const MAP_H = 713;
const MARKER_CLEAR_R = 44;

function clampTooltipCenter(x, y) {
  const margin = 6;
  const halfW = TOOLTIP_WIDTH / 2;
  return {
    x: Math.max(margin + halfW, Math.min(MAP_W - margin - halfW, x)),
    y: Math.max(margin + TOOLTIP_HEIGHT / 2, Math.min(MAP_H - margin - TOOLTIP_HEIGHT / 2, y)),
  };
}

function tooltipHitsMarker(tcx, tcy, pin) {
  const dx = Math.abs(tcx - pin.x);
  const dy = Math.abs(tcy - pin.y);
  if (dx < TOOLTIP_WIDTH / 2 + MARKER_CLEAR_R && dy < TOOLTIP_HEIGHT / 2 + MARKER_CLEAR_R) {
    return true;
  }
  return Math.hypot(tcx - pin.x, tcy - pin.y) < MARKER_CLEAR_R + 24;
}

function collidesWithPeers(tcx, tcy, selfId, peers) {
  return peers.some((p) => p.id !== selfId && tooltipHitsMarker(tcx, tcy, p));
}

export function computeTooltipCenter(pinX, pinY, eventId, peers, sealR) {
  const lead = sealR >= 30 ? 40 : 32;
  const gap = TOOLTIP_GAP;
  const candidates = [
    { x: pinX, y: pinY - lead - gap },
    { x: pinX, y: pinY + lead + gap },
    { x: pinX - 62, y: pinY },
    { x: pinX + 62, y: pinY },
  ];
  for (const c of candidates) {
    const clamped = clampTooltipCenter(c.x, c.y);
    if (!collidesWithPeers(clamped.x, clamped.y, eventId, peers)) {
      return clamped;
    }
  }
  return clampTooltipCenter(candidates[0].x, candidates[0].y);
}

export function renderTooltipLayer(parent, hoveredId, eventsById, pinPositions) {
  let layer = parent.querySelector(".map-event-tooltips-layer");
  if (!layer) {
    layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
    layer.setAttribute("class", "map-event-tooltips-layer");
    parent.appendChild(layer);
  }
  layer.replaceChildren();
  if (!hoveredId) return;

  const ev = eventsById.get(hoveredId);
  const pin = pinPositions.find((p) => p.id === hoveredId);
  if (!ev || !pin) return;

  const pageId = ev.pageId;
  const sealR = pageId === "a" ? 35 : 35;
  const { x, y } = computeTooltipCenter(pin.x, pin.y, hoveredId, pinPositions, sealR);

  const tipG = document.createElementNS("http://www.w3.org/2000/svg", "g");
  tipG.setAttribute("class", "map-event-marker__tooltip map-event-marker__tooltip--visible");
  tipG.setAttribute("transform", `translate(${x},${y})`);

  const tipBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  tipBg.setAttribute("class", "map-event-marker__tooltip-bg");
  tipBg.setAttribute("x", String(-TOOLTIP_WIDTH / 2));
  tipBg.setAttribute("y", String(-TOOLTIP_HEIGHT / 2));
  tipBg.setAttribute("width", String(TOOLTIP_WIDTH));
  tipBg.setAttribute("height", String(TOOLTIP_HEIGHT));

  const tipText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  tipText.setAttribute("class", "map-event-marker__tooltip-text");
  tipText.setAttribute("y", "2");
  tipText.setAttribute("text-anchor", "middle");
  tipText.textContent = ev.tooltip;

  tipG.appendChild(tipBg);
  tipG.appendChild(tipText);
  layer.appendChild(tipG);
}