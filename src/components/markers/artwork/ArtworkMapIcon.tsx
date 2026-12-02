import { useId, type ReactElement } from "react";
import type { ArtworkPinId } from "../../../data/historicalEvents/types";
import { artworkPublicSrc, RENAISSANCE_ARTWORK_IMAGES } from "../../../assets/renaissanceArtworkAssets";
import { BAROQUE_ARTWORK_IMAGES } from "../../../assets/baroqueArtworkAssets";
import { ARTWORK_PIN_METRICS } from "./artworkPinMetrics";
import { ROCOCO_ARTWORK_IMAGES } from "../../../assets/rococoArtworkAssets";
import {
  FRAME_PALETTES,
  frameStyleForPinId,
  type ArtworkFrameStyle,
  type FramePalette,
} from "./artworkFramePalette";

const FRAME_M = 2.5;
const FRAME_LIP = 1.2;

function matteOpening(x: number, y: number, w: number, h: number) {
  const edge = FRAME_M + FRAME_LIP;
  return { ix: x + edge, iy: y + edge, iw: w - edge * 2, ih: h - edge * 2 };
}

function GoldFrameShell({
  x,
  y,
  w,
  h,
  palette,
  frameStyle,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  palette: FramePalette;
  frameStyle?: ArtworkFrameStyle;
}) {
  const m = FRAME_M;
  const lip = FRAME_LIP;
  const { gold, goldDeep, goldHi, mat } = palette;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={goldDeep} rx={1.4} />
      <rect x={x + 0.6} y={y + 0.6} width={w - 1.2} height={h - 1.2} fill={gold} rx={1} />
      <rect x={x + m} y={y + m} width={w - m * 2} height={h - m * 2} fill={goldHi} opacity={0.35} rx={0.6} />
      {frameStyle === "rococo" && (
        <rect
          x={x + m + 0.35}
          y={y + m + 0.35}
          width={w - 2 * (m + 0.35)}
          height={h - 2 * (m + 0.35)}
          fill="none"
          stroke={goldHi}
          strokeWidth={0.45}
          opacity={0.85}
          rx={0.5}
        />
      )}
      <rect x={x + m + lip} y={y + m + lip} width={w - 2 * (m + lip)} height={h - 2 * (m + lip)} fill={mat} />
    </g>
  );
}

function FramedImage({
  x,
  y,
  w,
  h,
  src,
  clipId,
  palette,
  frameStyle,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  src: string;
  clipId: string;
  palette: FramePalette;
  frameStyle?: ArtworkFrameStyle;
}) {
  const { ix, iy, iw, ih } = matteOpening(x, y, w, h);
  return (
    <g>
      <GoldFrameShell x={x} y={y} w={w} h={h} palette={palette} frameStyle={frameStyle} />
      <clipPath id={clipId}>
        <rect x={ix} y={iy} width={iw} height={ih} />
      </clipPath>
      <image
        href={src}
        x={ix}
        y={iy}
        width={iw}
        height={ih}
        preserveAspectRatio="xMidYMid meet"
        clipPath={`url(#${clipId})`}
      />
    </g>
  );
}

type DrawProps = { uid: string; palette: FramePalette; frameStyle?: ArtworkFrameStyle };

function BotticelliPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["botticelli-venus"].main);
  return <FramedImage x={4} y={6} w={68} h={42} src={src} clipId={`aw-venus-${uid}`} palette={palette} />;
}

function LeonardoPin({ uid, palette }: DrawProps) {
  const left = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["leonardo-dual"].main);
  const right = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["leonardo-dual"].secondary!);
  return (
    <g>
      <FramedImage x={0} y={14} w={52} h={36} src={left} clipId={`aw-last-${uid}`} palette={palette} />
      <FramedImage x={34} y={4} w={30} h={44} src={right} clipId={`aw-mona-${uid}`} palette={palette} />
    </g>
  );
}

function ArnolfiniPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["van-eyck-arnolfini"].main);
  return <FramedImage x={4} y={2} w={38} h={56} src={src} clipId={`aw-arn-${uid}`} palette={palette} />;
}

function DonatelloPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["donatello-david"].main);
  return <FramedImage x={2} y={2} w={36} h={54} src={src} clipId={`aw-dav-${uid}`} palette={palette} />;
}

function MichelangeloPin({ uid, palette }: DrawProps) {
  const adam = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["michelangelo-triple"].secondary!);
  return <FramedImage x={4} y={6} w={68} h={42} src={adam} clipId={`aw-adam-${uid}`} palette={palette} />;
}

function RaphaelPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["raphael-school-athens"].main);
  return <FramedImage x={4} y={6} w={68} h={42} src={src} clipId={`aw-raph-${uid}`} palette={palette} />;
}

function TitianPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["titian-venus-urbino"].main);
  return <FramedImage x={4} y={6} w={68} h={42} src={src} clipId={`aw-tit-${uid}`} palette={palette} />;
}

function BruegelPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(RENAISSANCE_ARTWORK_IMAGES["bruegel-tower-babel"].main);
  return <FramedImage x={4} y={6} w={68} h={42} src={src} clipId={`aw-bru-${uid}`} palette={palette} />;
}

function CaravaggioPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(BAROQUE_ARTWORK_IMAGES["caravaggio-calling-matthew"].main);
  return <FramedImage x={4} y={6} w={68} h={42} src={src} clipId={`aw-car-${uid}`} palette={palette} />;
}

function RubensPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(BAROQUE_ARTWORK_IMAGES["rubens-descent-cross"].main);
  return <FramedImage x={2} y={2} w={38} h={54} src={src} clipId={`aw-rub-${uid}`} palette={palette} />;
}

function RembrandtPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(BAROQUE_ARTWORK_IMAGES["rembrandt-night-watch"].main);
  return <FramedImage x={4} y={6} w={68} h={42} src={src} clipId={`aw-rem-${uid}`} palette={palette} />;
}

function VelazquezPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(BAROQUE_ARTWORK_IMAGES["velazquez-las-meninas"].main);
  return <FramedImage x={2} y={2} w={38} h={54} src={src} clipId={`aw-vel-${uid}`} palette={palette} />;
}

function VermeerPin({ uid, palette }: DrawProps) {
  const src = artworkPublicSrc(BAROQUE_ARTWORK_IMAGES["vermeer-girl-pearl"].main);
  return <FramedImage x={2} y={2} w={38} h={54} src={src} clipId={`aw-ver-${uid}`} palette={palette} />;
}

function BoucherPin({ uid, palette, frameStyle }: DrawProps) {
  const src = artworkPublicSrc(ROCOCO_ARTWORK_IMAGES["boucher-pompadour"].main);
  return (
    <FramedImage
      x={2}
      y={2}
      w={38}
      h={54}
      src={src}
      clipId={`aw-bou-${uid}`}
      palette={palette}
      frameStyle={frameStyle}
    />
  );
}

function FragonardPin({ uid, palette, frameStyle }: DrawProps) {
  const src = artworkPublicSrc(ROCOCO_ARTWORK_IMAGES["fragonard-swing"].main);
  return (
    <FramedImage
      x={2}
      y={2}
      w={38}
      h={54}
      src={src}
      clipId={`aw-fra-${uid}`}
      palette={palette}
      frameStyle={frameStyle}
    />
  );
}

function DavidPin({ uid, palette, frameStyle }: DrawProps) {
  const src = artworkPublicSrc(ROCOCO_ARTWORK_IMAGES["david-napoleon-alps"].main);
  return (
    <FramedImage
      x={2}
      y={2}
      w={38}
      h={54}
      src={src}
      clipId={`aw-dav-n-${uid}`}
      palette={palette}
      frameStyle={frameStyle}
    />
  );
}

const DRAW: Record<ArtworkPinId, (p: DrawProps) => ReactElement> = {
  "botticelli-venus": BotticelliPin,
  "leonardo-dual": LeonardoPin,
  "van-eyck-arnolfini": ArnolfiniPin,
  "donatello-david": DonatelloPin,
  "michelangelo-triple": MichelangeloPin,
  "raphael-school-athens": RaphaelPin,
  "titian-venus-urbino": TitianPin,
  "bruegel-tower-babel": BruegelPin,
  "caravaggio-calling-matthew": CaravaggioPin,
  "rubens-descent-cross": RubensPin,
  "rembrandt-night-watch": RembrandtPin,
  "velazquez-las-meninas": VelazquezPin,
  "vermeer-girl-pearl": VermeerPin,
  "boucher-pompadour": BoucherPin,
  "fragonard-swing": FragonardPin,
  "david-napoleon-alps": DavidPin,
};

interface ArtworkMapIconProps {
  pinId: ArtworkPinId;
  className?: string;
}

export function ArtworkMapIcon({ pinId, className }: ArtworkMapIconProps) {
  const uid = useId().replace(/:/g, "");
  const { artboardW, artboardH } = ARTWORK_PIN_METRICS[pinId];
  const frameStyle = frameStyleForPinId(pinId);
  const palette = FRAME_PALETTES[frameStyle];
  const Draw = DRAW[pinId];
  return (
    <svg
      className={className}
      viewBox={`0 0 ${artboardW} ${artboardH}`}
      width={artboardW}
      height={artboardH}
      overflow="visible"
      aria-hidden
    >
      <Draw uid={uid} palette={palette} frameStyle={frameStyle} />
    </svg>
  );
}