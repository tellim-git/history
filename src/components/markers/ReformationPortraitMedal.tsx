import { useId } from "react";
import type { PersonArchivePortrait } from "../../data/historicalEvents/types";
import { portraitPublicSrc } from "../../assets/reformationPortraitAssets";

const FRAME_GOLD = "#C5A063";
const FRAME_BROWN = "#59432E";

export const PERSON_ARCHIVE_FRAME_PX = 72;
const INNER_INSET = 4.5;

const PORTRAIT_CLIP_BIAS_Y: Record<PersonArchivePortrait, number> = {
  "martin-luther": -3,
  "john-calvin": -2,
  "henry-viii": -4,
  "elizabeth-i": -3,
  "louis-xiv": -2,
  "philip-ii": -3,
  "thomas-hobbes": -2,
  "john-locke": -2,
  "jean-jacques-rousseau": -2,
};

interface ReformationPortraitMedalProps {
  portrait: PersonArchivePortrait;
  size?: number;
  className?: string;
}

/** Circular map medal with archival portrait image (72×72 default). */
export function ReformationPortraitMedal({
  portrait,
  size = PERSON_ARCHIVE_FRAME_PX,
  className,
}: ReformationPortraitMedalProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `reformation-portrait-clip-${portrait}-${uid}`;
  const r = size / 2;
  const innerR = r - INNER_INSET;
  const innerSize = innerR * 2;
  const biasY = PORTRAIT_CLIP_BIAS_Y[portrait];

  return (
    <g className={className} aria-hidden>
      <circle r={r} fill="none" stroke={FRAME_GOLD} strokeWidth={1.35} opacity={0.95} />
      <circle r={r - 2.2} fill="none" stroke={FRAME_GOLD} strokeWidth={0.55} />
      <circle
        r={innerR}
        fill="#1a1410"
        stroke={FRAME_BROWN}
        strokeWidth={0.75}
        opacity={0.92}
      />
      <defs>
        <clipPath id={clipId}>
          <circle r={innerR - 0.35} />
        </clipPath>
      </defs>
      <image
        href={portraitPublicSrc(portrait)}
        x={-innerR}
        y={-innerR + biasY}
        width={innerSize}
        height={innerSize}
        clipPath={`url(#${clipId})`}
        preserveAspectRatio="xMidYMid slice"
      />
      <circle r={r - 1.1} fill="none" stroke={FRAME_GOLD} strokeWidth={0.4} opacity={0.85} />
    </g>
  );
}