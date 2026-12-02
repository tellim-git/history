function stableHash(eventId) {
  let hash = 0;
  for (let i = 0; i < eventId.length; i++) {
    hash = (Math.imul(31, hash) + eventId.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function pinFloatStyle(eventId) {
  const h = stableHash(eventId);
  const duration = (3.5 + (h % 11) / 10).toFixed(2);
  const delay = (((h % 97) / 100) * 1.15).toFixed(3);
  return `--pin-float-duration:${duration}s;--pin-float-delay:${delay}s`;
}

export function elPinFloat(parent, eventId) {
  const float = document.createElementNS("http://www.w3.org/2000/svg", "g");
  float.setAttribute("class", "map-pin-float");
  float.setAttribute("style", pinFloatStyle(eventId));
  parent.appendChild(float);
  return float;
}