const MAP_SIZE = 56;
const BAROQUE_PORTRAIT_MAP_SCALE = (28 / 56) * 1.5;
const BAROQUE_LANDSCAPE_MAP_SCALE = (38 / 56) * 1.5;
const PIN_MAP_SCALE = {
  "van-eyck-arnolfini": 0.8,
  "donatello-david": 0.8,
  "caravaggio-calling-matthew": BAROQUE_LANDSCAPE_MAP_SCALE,
  "rubens-descent-cross": BAROQUE_PORTRAIT_MAP_SCALE,
  "rembrandt-night-watch": BAROQUE_LANDSCAPE_MAP_SCALE,
  "velazquez-las-meninas": BAROQUE_PORTRAIT_MAP_SCALE,
  "vermeer-girl-pearl": BAROQUE_PORTRAIT_MAP_SCALE,
};

function mapDisplaySize(pinId) {
  return MAP_SIZE * (PIN_MAP_SCALE[pinId] ?? 1);
}
const ASSET = "./assets/artworks/";

const METRICS = {
  "botticelli-venus": { w: 76, h: 52, ax: 38, ay: 48 },
  "leonardo-dual": { w: 88, h: 54, ax: 44, ay: 50 },
  "van-eyck-arnolfini": { w: 46, h: 62, ax: 23, ay: 58 },
  "donatello-david": { w: 40, h: 58, ax: 20, ay: 54 },
  "michelangelo-triple": { w: 76, h: 52, ax: 38, ay: 48 },
  "raphael-school-athens": { w: 76, h: 52, ax: 38, ay: 48 },
  "titian-venus-urbino": { w: 76, h: 52, ax: 38, ay: 48 },
  "bruegel-tower-babel": { w: 76, h: 52, ax: 38, ay: 48 },
  "caravaggio-calling-matthew": { w: 76, h: 52, ax: 38, ay: 48 },
  "rubens-descent-cross": { w: 42, h: 58, ax: 21, ay: 54 },
  "rembrandt-night-watch": { w: 76, h: 52, ax: 38, ay: 48 },
  "velazquez-las-meninas": { w: 42, h: 58, ax: 21, ay: 54 },
  "vermeer-girl-pearl": { w: 42, h: 58, ax: 21, ay: 54 },
  "boucher-pompadour": { w: 42, h: 58, ax: 21, ay: 54 },
  "fragonard-swing": { w: 42, h: 58, ax: 21, ay: 54 },
  "david-napoleon-alps": { w: 42, h: 58, ax: 21, ay: 54 },
};

export function artworkMarkerHitRect(pinId) {
  const m = METRICS[pinId] || METRICS["botticelli-venus"];
  const s = mapDisplaySize(pinId) / m.w;
  return { x: -m.ax * s, y: -m.ay * s, width: m.w * s, height: m.h * s };
}

const FILES = {
  "botticelli-venus": ["birth-of-venus.jpg"],
  "leonardo-dual": ["last-supper.jpg", "mona-lisa.jpg"],
  "van-eyck-arnolfini": ["arnolfini-portrait.jpg"],
  "donatello-david": ["donatello-david.webp"],
  "michelangelo-triple": ["creation-of-adam.jpg"],
  "raphael-school-athens": ["school-of-athens.jpg"],
  "titian-venus-urbino": ["venus-of-urbino.jpg"],
  "bruegel-tower-babel": ["tower-of-babel.jpg"],
  "caravaggio-calling-matthew": ["calling-of-saint-matthew.jpg"],
  "rubens-descent-cross": ["rubens-descent-from-cross.jpg"],
  "rembrandt-night-watch": ["night-watch.jpg"],
  "velazquez-las-meninas": ["las-meninas.jpg"],
  "vermeer-girl-pearl": ["girl-with-pearl-earring.jpg"],
  "boucher-pompadour": ["boucher-pompadour.jpg"],
  "fragonard-swing": ["fragonard-swing.jpg"],
  "david-napoleon-alps": ["david-napoleon-alps.jpg"],
};

const BAROQUE_PINS = new Set([
  "caravaggio-calling-matthew",
  "rubens-descent-cross",
  "rembrandt-night-watch",
  "velazquez-las-meninas",
  "vermeer-girl-pearl",
]);

const ROCOCO_PINS = new Set(["boucher-pompadour", "fragonard-swing", "david-napoleon-alps"]);

function el(name, attrs, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  parent?.appendChild(node);
  return node;
}

function iconTransform(size, m) {
  const s = size / m.w;
  return `translate(${-m.ax * s},${-m.ay * s}) scale(${s})`;
}

const FRAME_M = 2.5;
const FRAME_LIP = 1.2;

function matteOpening(x, y, w, h) {
  const edge = FRAME_M + FRAME_LIP;
  return { ix: x + edge, iy: y + edge, iw: w - edge * 2, ih: h - edge * 2 };
}

function frameStyleForPin(pinId) {
  if (BAROQUE_PINS.has(pinId)) return "baroque";
  if (ROCOCO_PINS.has(pinId)) return "rococo";
  return "renaissance";
}

function goldShell(parent, x, y, w, h, style = "renaissance") {
  const m = FRAME_M;
  const lip = FRAME_LIP;
  const deep = style === "baroque" ? "#6E5528" : style === "rococo" ? "#B89A58" : "#8A6B38";
  const gold = style === "baroque" ? "#B08A3C" : style === "rococo" ? "#D4B878" : "#C5A063";
  const hi = style === "baroque" ? "#C9A24E" : style === "rococo" ? "#F0E6C8" : "#E2C88E";
  const mat = style === "baroque" ? "#16120E" : style === "rococo" ? "#1C1814" : "#1E1812";
  el("rect", { x, y, width: w, height: h, fill: deep, rx: 1.4 }, parent);
  el("rect", { x: x + 0.6, y: y + 0.6, width: w - 1.2, height: h - 1.2, fill: gold, rx: 1 }, parent);
  el(
    "rect",
    { x: x + m, y: y + m, width: w - m * 2, height: h - m * 2, fill: hi, opacity: 0.35, rx: 0.6 },
    parent
  );
  if (style === "rococo") {
    el(
      "rect",
      {
        x: x + m + 0.35,
        y: y + m + 0.35,
        width: w - 2 * (m + 0.35),
        height: h - 2 * (m + 0.35),
        fill: "none",
        stroke: hi,
        "stroke-width": 0.45,
        opacity: 0.85,
        rx: 0.5,
      },
      parent
    );
  }
  el(
    "rect",
    {
      x: x + m + lip,
      y: y + m + lip,
      width: w - 2 * (m + lip),
      height: h - 2 * (m + lip),
      fill: mat,
    },
    parent
  );
}

function framed(parent, x, y, w, h, href, clipId, style = "renaissance") {
  goldShell(parent, x, y, w, h, style);
  const { ix, iy, iw, ih } = matteOpening(x, y, w, h);
  const svgRoot = parent.ownerSVGElement || parent;
  let defs = svgRoot.querySelector("defs");
  if (!defs) defs = el("defs", {}, svgRoot);
  const cp = el("clipPath", { id: clipId }, defs);
  el("rect", { x: ix, y: iy, width: iw, height: ih }, cp);
  el(
    "image",
    {
      href,
      x: ix,
      y: iy,
      width: iw,
      height: ih,
      preserveAspectRatio: "xMidYMid meet",
      "clip-path": `url(#${clipId})`,
    },
    parent
  );
}

let clipSeq = 0;

function drawPin(parent, pinId) {
  const uid = `aw${clipSeq++}`;
  const style = frameStyleForPin(pinId);
  const f = (x, y, w, h, file, clip) => framed(parent, x, y, w, h, `${ASSET}${file}`, clip, style);
  if (pinId === "botticelli-venus") {
    f(4, 6, 68, 42, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "leonardo-dual") {
    framed(parent, 0, 14, 52, 36, `${ASSET}${FILES[pinId][0]}`, `c-l-${uid}`);
    framed(parent, 34, 4, 30, 44, `${ASSET}${FILES[pinId][1]}`, `c-r-${uid}`);
  } else if (pinId === "van-eyck-arnolfini") {
    framed(parent, 4, 2, 38, 56, `${ASSET}${FILES[pinId][0]}`, `c-${uid}`);
  } else if (pinId === "donatello-david") {
    framed(parent, 2, 2, 36, 54, `${ASSET}${FILES[pinId][0]}`, `c-${uid}`);
  } else if (pinId === "michelangelo-triple") {
    framed(parent, 4, 6, 68, 42, `${ASSET}${FILES[pinId][0]}`, `c-${uid}`);
  } else if (pinId === "raphael-school-athens") {
    framed(parent, 4, 6, 68, 42, `${ASSET}${FILES[pinId][0]}`, `c-${uid}`);
  } else if (pinId === "titian-venus-urbino") {
    framed(parent, 4, 6, 68, 42, `${ASSET}${FILES[pinId][0]}`, `c-${uid}`);
  } else if (pinId === "bruegel-tower-babel") {
    f(4, 6, 68, 42, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "caravaggio-calling-matthew") {
    f(4, 6, 68, 42, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "rubens-descent-cross") {
    f(2, 2, 38, 54, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "rembrandt-night-watch") {
    f(4, 6, 68, 42, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "velazquez-las-meninas") {
    f(2, 2, 38, 54, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "vermeer-girl-pearl") {
    f(2, 2, 38, 54, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "boucher-pompadour") {
    f(2, 2, 38, 54, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "fragonard-swing") {
    f(2, 2, 38, 54, FILES[pinId][0], `c-${uid}`);
  } else if (pinId === "david-napoleon-alps") {
    f(2, 2, 38, 54, FILES[pinId][0], `c-${uid}`);
  }
}

export function appendArtworkMapIcon(stack, pinId, size = mapDisplaySize(pinId)) {
  const wrap = el("g", { class: "map-artwork-marker__art-wrap" }, stack);
  const m = METRICS[pinId] || METRICS["botticelli-venus"];
  const inner = el(
    "g",
    {
      transform: iconTransform(size, m),
      viewBox: `0 0 ${m.w} ${m.h}`,
    },
    wrap
  );
  drawPin(inner, pinId);
}

export function artworkImageSrc(file) {
  return `${ASSET}${file}`;
}

export function sidebarFramedImageMarkup(file, variant = "framed", frameStyle = "renaissance") {
  const src = artworkImageSrc(file);
  if (variant === "sculpture") {
    return `<figure class="sidebar-artwork-sculpture-figure"><img class="sidebar-artwork-sculpture-img" src="${src}" alt="" loading="lazy" /><span class="sidebar-artwork-sculpture-pedestal" aria-hidden="true"></span></figure>`;
  }
  const frameCls =
    frameStyle === "baroque"
      ? " sidebar-artwork-gold-frame--baroque"
      : frameStyle === "rococo"
        ? " sidebar-artwork-gold-frame--rococo"
        : "";
  return `<figure class="sidebar-artwork-frame-figure"><div class="sidebar-artwork-gold-frame${frameCls}"><div class="sidebar-artwork-gold-frame__mat"><img class="sidebar-artwork-gold-frame__img" src="${src}" alt="" loading="lazy" /></div></div></figure>`;
}