import type React from "react";
import type { RococoMonarchIllustration } from "../../../data/historicalEvents/types";

const C = {
  outline: "#5A5060",
  gold: "#D4B878",
  goldDeep: "#A88848",
  ivory: "#FAF6EE",
  navy: "#2E3D56",
  blue: "#4A6088",
  prussian: "#3D4F6A",
  burgundy: "#8B3D48",
  green: "#3D5C48",
  skin: "#E8D4C4",
  skinShadow: "#C9B0A0",
  hairBrown: "#4A3228",
  hairPowder: "#E8E4DC",
  lace: "#F5F0E8",
};

interface BustProps {
  className?: string;
}

function PeterTheGreatBust({ className }: BustProps) {
  return (
    <g className={className}>
      <path fill={C.hairBrown} d="M48 42 C52 28 68 22 84 26 C96 30 102 40 100 52 C98 58 94 62 88 64 L52 64 C46 60 44 52 48 42 Z" />
      <path fill={C.skin} stroke={C.outline} strokeWidth="0.6" d="M54 38 C70 32 88 38 92 54 C94 68 88 82 70 88 C52 88 44 72 46 56 C48 44 52 40 54 38 Z" />
      <path fill={C.hairBrown} d="M64 70 C72 74 78 72 84 68 C86 72 82 78 72 80 C66 80 62 76 64 70 Z" />
      <path fill={C.hairBrown} d="M58 68 C54 72 56 78 62 80 C58 76 56 72 58 68 Z" />
      <path fill="none" stroke={C.outline} strokeWidth="0.5" d="M68 52 L76 52 M66 60 L78 58" opacity="0.5" />
      <path fill={C.green} stroke={C.outline} strokeWidth="0.75" d="M38 88 L102 88 L98 132 L42 132 Z" />
      <path fill={C.burgundy} d="M42 88 H98 V96 H42 Z" />
      <path fill={C.gold} stroke={C.goldDeep} strokeWidth="0.4" d="M48 92 H92 V94 H48 Z" />
      <ellipse cx="52" cy="102" rx="4" ry="3" fill={C.gold} stroke={C.outline} strokeWidth="0.35" />
      <ellipse cx="70" cy="108" rx="5" ry="4" fill={C.goldDeep} stroke={C.gold} strokeWidth="0.4" />
      <ellipse cx="88" cy="102" rx="4" ry="3" fill={C.gold} stroke={C.outline} strokeWidth="0.35" />
      <path fill={C.green} opacity="0.35" d="M54 98 L86 98 L84 128 L56 128 Z" />
    </g>
  );
}

function CatherineIIBust({ className }: BustProps) {
  return (
    <g className={className}>
      <path fill={C.hairPowder} d="M42 36 C50 20 72 18 92 24 C108 30 112 44 108 56 C104 64 98 68 90 68 L50 66 C44 58 40 48 42 36 Z" />
      <path fill={C.gold} stroke={C.goldDeep} strokeWidth="0.6" d="M58 22 L70 14 L82 22 L78 30 L62 30 Z" />
      <circle cx="70" cy="20" r="2" fill="#E8E0F0" stroke={C.gold} strokeWidth="0.35" />
      <path fill={C.skin} stroke={C.outline} strokeWidth="0.55" d="M52 40 C68 34 88 38 94 54 C96 70 88 84 70 88 C52 86 46 68 48 52 C50 42 52 40 52 40 Z" />
      <path fill={C.blue} stroke={C.outline} strokeWidth="0.75" d="M36 86 L104 86 L100 134 L40 134 Z" />
      <path fill={C.ivory} d="M46 90 H94 V108 H46 Z" opacity="0.9" />
      <path fill={C.burgundy} d="M40 86 H100 V92 H40 Z" opacity="0.85" />
      <ellipse cx="70" cy="78" rx="8" ry="3" fill="none" stroke="#E8E8F0" strokeWidth="1.2" />
      <circle cx="70" cy="78" r="2" fill="#F0F0F8" stroke={C.gold} strokeWidth="0.35" />
      <path fill={C.gold} opacity="0.5" d="M58 112 L82 112 L80 120 L60 120 Z" />
    </g>
  );
}

function MariaTheresaBust({ className }: BustProps) {
  return (
    <g className={className}>
      <path fill={C.hairPowder} d="M50 40 C56 30 70 28 84 32 C94 36 98 46 96 56 C94 62 88 66 82 66 L54 64 C48 58 48 48 50 40 Z" />
      <path fill={C.gold} d="M62 30 L70 26 L78 30 L74 36 L66 36 Z" stroke={C.goldDeep} strokeWidth="0.45" />
      <path fill={C.skin} stroke={C.outline} strokeWidth="0.55" d="M54 42 C70 38 86 44 90 58 C92 72 84 84 68 86 C52 86 46 70 48 54 C50 46 52 42 54 42 Z" />
      <path fill={C.navy} stroke={C.outline} strokeWidth="0.75" d="M40 88 L100 88 L96 132 L44 132 Z" />
      <path fill={C.ivory} d="M48 92 H92 V124 H48 Z" />
      <path fill={C.lace} opacity="0.6" d="M52 94 H88 V100 H52 Z" />
      <path fill={C.gold} d="M44 88 H96 V94 H44 Z" opacity="0.85" />
      <ellipse cx="62" cy="80" rx="3" ry="2" fill="#F8F4F0" stroke={C.gold} strokeWidth="0.3" />
      <ellipse cx="78" cy="80" rx="3" ry="2" fill="#F8F4F0" stroke={C.gold} strokeWidth="0.3" />
    </g>
  );
}

function FrederickIIBust({ className }: BustProps) {
  return (
    <g className={className}>
      <path fill={C.hairPowder} d="M52 38 C58 28 74 26 88 32 C98 38 100 48 98 58 L54 62 C48 54 48 44 52 38 Z" />
      <path fill={C.prussian} stroke={C.gold} strokeWidth="0.7" d="M56 32 L72 18 L88 32 L84 40 L60 40 Z" />
      <path fill={C.skin} stroke={C.outline} strokeWidth="0.55" d="M54 40 C70 36 88 42 92 56 C94 70 86 82 70 86 C54 84 48 68 50 52 C52 42 54 40 54 40 Z" />
      <path fill={C.prussian} stroke={C.outline} strokeWidth="0.75" d="M38 88 L102 88 L98 134 L42 134 Z" />
      <path fill={C.burgundy} d="M42 88 H98 V96 H42 Z" />
      {[
        [56, 104],
        [70, 108],
        [84, 104],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="2.2" fill={C.gold} stroke={C.outline} strokeWidth="0.3" />
      ))}
      <path fill={C.gold} opacity="0.45" d="M50 98 H90 V100 H50 Z" />
      <ellipse cx="70" cy="116" rx="5" ry="4" fill={C.goldDeep} stroke={C.gold} strokeWidth="0.4" />
    </g>
  );
}

const BUSTS: Record<RococoMonarchIllustration, (p: BustProps) => React.ReactElement> = {
  "peter-the-great": PeterTheGreatBust,
  "catherine-ii": CatherineIIBust,
  "maria-theresa": MariaTheresaBust,
  "frederick-ii": FrederickIIBust,
};

interface RococoMonarchIllustrationArtProps {
  id: RococoMonarchIllustration;
  className?: string;
}

export function RococoMonarchIllustrationArt({ id, className }: RococoMonarchIllustrationArtProps) {
  const Bust = BUSTS[id];
  return <Bust className={className} />;
}